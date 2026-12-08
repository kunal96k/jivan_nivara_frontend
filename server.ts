import 'dotenv/config';
import { spawn } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express, { type Request, type Response, type NextFunction } from 'express';
import {
  generateDonationReference,
  isValidEmail,
  normalizeIndianMobile,
  validateContactForm,
  validateDonationLookupInput,
  validateDonationStep1,
  validateNewsletterEmail,
  validatePaymentReferenceStep,
  validateVolunteerForm,
  type DonationStatus,
} from './src/utils/ngoLogic';
import {
  createAdminSession,
  decodeAndSaveImageUpload,
  getPublicConfig,
  hashPassword,
  loadStore,
  resolveConfinedUploadPath,
  revokeAdminSession,
  saveStore,
  validateAdminSession,
  verifyPassword,
  verifyTimingSafeString,
  type ConsentedStoryRecord,
  type DonationRecord,
} from './server/store';

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

function getBearerToken(req: Request): string | undefined {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer ')) return undefined;
  return auth.slice('Bearer '.length).trim();
}

function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const token = getBearerToken(req);
  if (!validateAdminSession(token)) {
    res.status(401).json({ error: 'Administrator sign-in required.' });
    return;
  }
  next();
}

function getEnvAdminPasscode(): string {
  return (process.env.ADMIN_PASSCODE || '').trim();
}

function getBaseUrl(req: Request): string {
  const envUrl = (process.env.APP_URL || '').trim().replace(/\/+$/, '');
  if (envUrl && /^https?:\/\//.test(envUrl)) return envUrl;
  const proto = (req.headers['x-forwarded-proto'] as string) || req.protocol || 'http';
  const host = (req.headers['x-forwarded-host'] as string) || req.get('host') || `localhost:${PORT}`;
  return `${proto}://${host}`;
}

function openBrowserUrl(url: string): void {
  try {
    if (process.platform === 'win32') {
      const child = spawn('cmd', ['/c', 'start', '', url], {
        detached: true,
        stdio: 'ignore',
        windowsHide: true,
      });
      child.unref();
    } else if (process.platform === 'darwin') {
      const child = spawn('open', [url], { detached: true, stdio: 'ignore' });
      child.unref();
    } else {
      const child = spawn('xdg-open', [url], { detached: true, stdio: 'ignore' });
      child.unref();
    }
  } catch {
    // Ignore browser launch failures in headless environments
  }
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '12mb' }));

  // Basic security headers compatible with iframe embedding
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // --------------------------------------------------------------------------
  // SEO Routes: robots.txt & dynamic multilingual sitemap.xml
  // --------------------------------------------------------------------------
  app.get('/robots.txt', (req, res) => {
    const base = getBaseUrl(req);
    res.type('text/plain').send(
      `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\n\nSitemap: ${base}/sitemap.xml\n`,
    );
  });

  app.get('/sitemap.xml', (req, res) => {
    const base = getBaseUrl(req);
    const paths = [
      '/',
      '/about',
      '/programs',
      '/programs/safe-shelter',
      '/programs/food-and-nutrition',
      '/programs/clothing-and-essentials',
      '/programs/medical-assistance',
      '/programs/women-rehabilitation',
      '/programs/family-reunification-support',
      '/programs/independent-living-support',
      '/impact',
      '/stories',
      '/donate-now',
      '/get-involved',
      '/blog',
      '/blog/why-safe-shelter-matters-for-homeless-women-in-nashik',
      '/blog/how-nutritious-meals-and-healthcare-support-recovery',
      '/blog/how-citizens-in-nashik-can-support-vulnerable-women',
      '/contact',
      '/faq',
      '/legal/privacy-policy',
      '/legal/terms-of-use',
      '/legal/cookie-policy',
    ];
    const urlsXml = paths
      .map((p) => {
        const mrUrl = `${base}${p === '/' ? '' : p}`;
        const enUrl = `${base}/en${p === '/' ? '' : p}`;
        const hiUrl = `${base}/hi${p === '/' ? '' : p}`;
        const priority = p === '/' ? '1.0' : p === '/donate-now' ? '0.95' : '0.8';
        return `  <url>
    <loc>${mrUrl || base + '/'}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}" />
    <xhtml:link rel="alternate" hreflang="hi" href="${hiUrl}" />
    <xhtml:link rel="alternate" hreflang="mr" href="${mrUrl || base + '/'}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${mrUrl || base + '/'}" />
    <priority>${priority}</priority>
  </url>`;
      })
      .join('\n');

    res
      .type('application/xml')
      .send(
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urlsXml}\n</urlset>`,
      );
  });

  // --------------------------------------------------------------------------
  // Public Config & UPI QR endpoint
  // --------------------------------------------------------------------------
  app.get('/api/config', (_req, res) => {
    const store = loadStore();
    res.json(getPublicConfig(store));
  });

  app.get('/api/config/upi-qr', (_req, res) => {
    const store = loadStore();
    if (!store.config.upiQrFilename || !store.config.upiQrMime) {
      res.status(404).json({ error: 'Official UPI QR code not configured yet.' });
      return;
    }
    const filePath = resolveConfinedUploadPath(store.config.upiQrFilename);
    if (!filePath) {
      res.status(404).json({ error: 'UPI QR file not found.' });
      return;
    }
    res.setHeader('Content-Type', store.config.upiQrMime);
    res.setHeader('Cache-Control', 'no-store');
    res.sendFile(filePath);
  });

  // --------------------------------------------------------------------------
  // Public Donation Submission (ALWAYS saved as Pending Verification!)
  // --------------------------------------------------------------------------
  app.post('/api/donations', (req, res) => {
    try {
      const store = loadStore();
      const body = req.body ?? {};
      const amount = Number(body.amount);
      const step1 = validateDonationStep1({
        fullName: String(body.fullName || ''),
        mobile: String(body.mobile || ''),
        email: String(body.email || ''),
        amount,
        purpose: String(body.purpose || ''),
        address: String(body.address || ''),
        city: String(body.city || ''),
        state: String(body.state || ''),
        pinCode: String(body.pinCode || ''),
        pan: String(body.pan || ''),
      });
      if (!step1.valid) {
        res.status(400).json({ error: 'Please check donor information fields.', errors: step1.errors });
        return;
      }

      const step4 = validatePaymentReferenceStep({
        transactionId: String(body.transactionId || ''),
        paymentDate: String(body.paymentDate || ''),
        amount,
      });
      if (!step4.valid) {
        res.status(400).json({ error: 'Please check payment reference fields.', errors: step4.errors });
        return;
      }

      let screenshotFilename: string | null = null;
      let screenshotMime: string | null = null;
      if (typeof body.screenshotDataUrl === 'string' && body.screenshotDataUrl.trim().length > 0) {
        const saved = decodeAndSaveImageUpload(
          body.screenshotDataUrl,
          store.config.maxScreenshotSizeMb || 5,
          'receipt-proof',
        );
        screenshotFilename = saved.filename;
        screenshotMime = saved.mime;
      }

      const canonicalMobile = normalizeIndianMobile(String(body.mobile || '')) || String(body.mobile || '').trim();
      const now = Date.now();
      const referenceNumber = generateDonationReference(now, crypto.randomBytes(3).toString('hex'));

      // SECURITY: Never auto-verify UPI donations, even when a screenshot is uploaded.
      const record: DonationRecord = {
        id: crypto.randomUUID(),
        referenceNumber,
        fullName: String(body.fullName || '').trim().slice(0, 120),
        mobile: canonicalMobile,
        email: String(body.email || '').trim().slice(0, 160),
        amount: Math.round(amount),
        frequency: body.frequency === 'monthly' && store.config.monthlyRecurringEnabled ? 'monthly' : 'once',
        purpose: String(body.purpose || '').trim().slice(0, 120),
        address: String(body.address || '').trim().slice(0, 300),
        city: String(body.city || '').trim().slice(0, 80),
        state: String(body.state || '').trim().slice(0, 80),
        pinCode: String(body.pinCode || '').trim().slice(0, 10),
        pan: String(body.pan || '').trim().toUpperCase().slice(0, 10),
        message: String(body.message || '').trim().slice(0, 500),
        transactionId: String(body.transactionId || '').trim().slice(0, 40),
        paymentDate: String(body.paymentDate || '').trim().slice(0, 20),
        paymentMethod: 'UPI',
        screenshotFilename,
        screenshotMime,
        status: 'Pending Verification',
        adminRemark: '',
        createdAt: new Date(now).toISOString(),
        verifiedAt: null,
      };

      store.donations.unshift(record);
      saveStore(store);

      res.status(201).json({
        referenceNumber: record.referenceNumber,
        status: record.status,
        amount: record.amount,
        paymentDate: record.paymentDate,
        transactionId: record.transactionId,
        createdAt: record.createdAt,
        hasScreenshot: Boolean(record.screenshotFilename),
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to save donation submission.';
      res.status(400).json({ error: msg });
    }
  });

  // Public Donation Verification Status & Official Receipt Lookup (Ref mandatory, Mobile optional)
  app.get('/api/donations/lookup', (req, res) => {
    const rawRef = String(req.query.ref || '').trim();
    const rawMobile = String(req.query.mobile || '').trim();
    const check = validateDonationLookupInput({ ref: rawRef, mobile: rawMobile });
    if (!check.valid) {
      res.status(400).json({ error: check.errors.ref || check.errors.mobile });
      return;
    }
    const ref = rawRef.toUpperCase();
    const mobile = rawMobile ? normalizeIndianMobile(rawMobile) : null;
    const store = loadStore();
    const match = store.donations.find(
      (d) =>
        d.referenceNumber.toUpperCase() === ref &&
        (!mobile || d.mobile === mobile),
    );
    if (!match) {
      res.status(404).json({
        error: mobile
          ? 'No matching donation record found for this reference and mobile number.'
          : 'No matching donation record found for this reference number.',
      });
      return;
    }

    // Only emit official receipt details if status === 'Verified'
    res.json({
      referenceNumber: match.referenceNumber,
      donorName: match.fullName,
      amount: match.amount,
      purpose: match.purpose,
      transactionId: match.transactionId,
      paymentDate: match.paymentDate,
      paymentMethod: match.paymentMethod,
      status: match.status,
      verifiedAt: match.verifiedAt,
      receiptEligible: match.status === 'Verified',
      officialEmail: store.config.officialEmail,
    });
  });

  // --------------------------------------------------------------------------
  // Volunteer, Contact & Newsletter Public Endpoints
  // --------------------------------------------------------------------------
  app.post('/api/volunteers', (req, res) => {
    const body = req.body ?? {};
    const check = validateVolunteerForm({
      fullName: String(body.fullName || ''),
      mobile: String(body.mobile || ''),
      email: String(body.email || ''),
      city: String(body.city || ''),
      pinCode: String(body.pinCode || ''),
      areaOfSupport: String(body.areaOfSupport || ''),
    });
    if (!check.valid) {
      res.status(400).json({ error: 'Invalid volunteer submission.', errors: check.errors });
      return;
    }
    const store = loadStore();
    const entry = {
      id: crypto.randomUUID(),
      fullName: String(body.fullName || '').trim().slice(0, 120),
      mobile: normalizeIndianMobile(String(body.mobile || '')) || String(body.mobile || '').trim(),
      email: String(body.email || '').trim().slice(0, 160),
      city: String(body.city || '').trim().slice(0, 80),
      pinCode: String(body.pinCode || '').trim().slice(0, 10),
      areaOfSupport: String(body.areaOfSupport || '').trim().slice(0, 120),
      availability: String(body.availability || 'Weekends').trim().slice(0, 60),
      message: String(body.message || '').trim().slice(0, 500),
      preferredLanguage: String(body.preferredLanguage || 'mr').slice(0, 10),
      createdAt: new Date().toISOString(),
    };
    store.volunteers.unshift(entry);
    saveStore(store);
    res.status(201).json({ id: entry.id, fullName: entry.fullName });
  });

  app.post('/api/contact', (req, res) => {
    const body = req.body ?? {};
    const check = validateContactForm({
      name: String(body.name || ''),
      mobile: String(body.mobile || ''),
      email: String(body.email || ''),
      subject: String(body.subject || ''),
      message: String(body.message || ''),
    });
    if (!check.valid) {
      res.status(400).json({ error: 'Invalid enquiry details.', errors: check.errors });
      return;
    }
    const store = loadStore();
    const entry = {
      id: crypto.randomUUID(),
      name: String(body.name || '').trim().slice(0, 120),
      mobile: normalizeIndianMobile(String(body.mobile || '')) || String(body.mobile || '').trim(),
      email: String(body.email || '').trim().slice(0, 160),
      subject: String(body.subject || '').trim().slice(0, 160),
      message: String(body.message || '').trim().slice(0, 1000),
      createdAt: new Date().toISOString(),
    };
    store.contacts.unshift(entry);
    saveStore(store);
    res.status(201).json({ id: entry.id });
  });

  app.post('/api/newsletter', (req, res) => {
    const email = String(req.body?.email || '').trim().toLowerCase();
    const check = validateNewsletterEmail(email);
    if (!check.valid) {
      res.status(400).json({ error: check.errors.email || 'Invalid email address.' });
      return;
    }
    const store = loadStore();
    if (!store.newsletter.some((s) => s.email === email)) {
      store.newsletter.unshift({
        id: crypto.randomUUID(),
        email: email.slice(0, 160),
        createdAt: new Date().toISOString(),
      });
      saveStore(store);
    }
    res.status(201).json({ ok: true });
  });

  // --------------------------------------------------------------------------
  // Admin Authentication (process.env.ADMIN_PASSCODE OR atomic first-run claim)
  // --------------------------------------------------------------------------
  app.get('/api/admin/auth-status', (req, res) => {
    const store = loadStore();
    const envPasscodeSet = getEnvAdminPasscode().length > 0;
    const needsSetup = !envPasscodeSet && !store.adminCredential;
    const authenticated = validateAdminSession(getBearerToken(req));
    res.json({ needsSetup, envPasscodeSet, authenticated });
  });

  app.post('/api/admin/bootstrap', (req, res) => {
    const store = loadStore();
    if (getEnvAdminPasscode().length > 0) {
      res.status(403).json({ error: 'Admin passcode is managed via server environment variables.' });
      return;
    }
    if (store.adminCredential) {
      res.status(409).json({ error: 'Administrator password has already been configured.' });
      return;
    }
    const password = String(req.body?.password || '');
    if (password.length < 8) {
      res.status(400).json({ error: 'Password must be at least 8 characters long.' });
      return;
    }
    const { salt, hash } = hashPassword(password);
    store.adminCredential = { salt, hash, createdAt: new Date().toISOString() };
    saveStore(store);
    const token = createAdminSession();
    res.status(201).json({ token });
  });

  app.post('/api/admin/login', (req, res) => {
    const password = String(req.body?.password || '');
    if (!password) {
      res.status(400).json({ error: 'Please enter the administrator password.' });
      return;
    }
    const envPasscode = getEnvAdminPasscode();
    if (envPasscode.length > 0) {
      if (!verifyTimingSafeString(password, envPasscode)) {
        res.status(401).json({ error: 'Invalid administrator password.' });
        return;
      }
      res.json({ token: createAdminSession() });
      return;
    }
    const store = loadStore();
    if (!store.adminCredential) {
      res.status(409).json({ error: 'First-run administrator setup is required.' });
      return;
    }
    if (!verifyPassword(password, store.adminCredential.salt, store.adminCredential.hash)) {
      res.status(401).json({ error: 'Invalid administrator password.' });
      return;
    }
    res.json({ token: createAdminSession() });
  });

  app.post('/api/admin/logout', (req, res) => {
    revokeAdminSession(getBearerToken(req));
    res.json({ ok: true });
  });

  // --------------------------------------------------------------------------
  // Admin Protected Routes (Donations, Screenshots, UPI Config, Stories, Inbox)
  // --------------------------------------------------------------------------
  app.get('/api/admin/dashboard', requireAdmin, (_req, res) => {
    const store = loadStore();
    const pendingCount = store.donations.filter((d) => d.status === 'Pending Verification').length;
    res.json({
      config: getPublicConfig(store),
      pendingDonationsCount: pendingCount,
      donations: store.donations.map((d) => ({
        ...d,
        hasScreenshot: Boolean(d.screenshotFilename),
        screenshotFilename: undefined,
      })),
      volunteers: store.volunteers,
      contacts: store.contacts,
      newsletterCount: store.newsletter.length,
    });
  });

  app.get('/api/admin/donations/:id/screenshot', requireAdmin, (req, res) => {
    const store = loadStore();
    const donation = store.donations.find((d) => d.id === req.params.id);
    if (!donation || !donation.screenshotFilename || !donation.screenshotMime) {
      res.status(404).json({ error: 'No screenshot uploaded for this donation.' });
      return;
    }
    const resolved = resolveConfinedUploadPath(donation.screenshotFilename);
    if (!resolved) {
      res.status(404).json({ error: 'Screenshot file not found.' });
      return;
    }
    res.setHeader('Content-Type', donation.screenshotMime);
    res.setHeader('Content-Disposition', 'inline');
    res.setHeader('Cache-Control', 'no-store');
    res.sendFile(resolved);
  });

  app.patch('/api/admin/donations/:id', requireAdmin, (req, res) => {
    const store = loadStore();
    const donation = store.donations.find((d) => d.id === req.params.id);
    if (!donation) {
      res.status(404).json({ error: 'Donation record not found.' });
      return;
    }
    const nextStatus = req.body?.status as DonationStatus;
    const allowed: DonationStatus[] = ['Pending Verification', 'Verified', 'Rejected'];
    if (!allowed.includes(nextStatus)) {
      res.status(400).json({ error: 'Invalid payment verification status.' });
      return;
    }
    donation.status = nextStatus;
    donation.adminRemark = String(req.body?.adminRemark || '').trim().slice(0, 500);
    donation.verifiedAt = nextStatus === 'Verified' ? new Date().toISOString() : null;
    saveStore(store);

    res.json({
      ...donation,
      hasScreenshot: Boolean(donation.screenshotFilename),
      screenshotFilename: undefined,
    });
  });

  app.put('/api/admin/config', requireAdmin, (req, res) => {
    try {
      const store = loadStore();
      const body = req.body ?? {};

      if (typeof body.upiId === 'string') {
        const cleanedUpi = body.upiId.trim();
        if (cleanedUpi && !/^[a-zA-Z0-9._-]{2,}@[a-zA-Z0-9._-]{2,}$/.test(cleanedUpi)) {
          res.status(400).json({ error: 'Invalid UPI ID format (example: name@bank).' });
          return;
        }
        store.config.upiId = cleanedUpi;
      }

      if (typeof body.officialEmail === 'string') {
        const cleanedEmail = body.officialEmail.trim();
        if (cleanedEmail && !isValidEmail(cleanedEmail)) {
          res.status(400).json({ error: 'Invalid official email format.' });
          return;
        }
        store.config.officialEmail = cleanedEmail;
      }

      if (body.maxScreenshotSizeMb !== undefined) {
        const mb = Number(body.maxScreenshotSizeMb);
        if (!Number.isFinite(mb) || mb < 1 || mb > 10) {
          res.status(400).json({ error: 'Max screenshot size must be between 1 and 10 MB.' });
          return;
        }
        store.config.maxScreenshotSizeMb = Math.round(mb);
      }

      if (typeof body.monthlyRecurringEnabled === 'boolean') {
        store.config.monthlyRecurringEnabled = body.monthlyRecurringEnabled;
      }

      if (body.removeUpiQr === true && store.config.upiQrFilename) {
        const oldPath = resolveConfinedUploadPath(store.config.upiQrFilename);
        if (oldPath) fs.unlinkSync(oldPath);
        store.config.upiQrFilename = null;
        store.config.upiQrMime = null;
      } else if (typeof body.upiQrDataUrl === 'string' && body.upiQrDataUrl.trim()) {
        const saved = decodeAndSaveImageUpload(body.upiQrDataUrl, 5, 'official-upi-qr');
        if (store.config.upiQrFilename) {
          const oldPath = resolveConfinedUploadPath(store.config.upiQrFilename);
          if (oldPath) fs.unlinkSync(oldPath);
        }
        store.config.upiQrFilename = saved.filename;
        store.config.upiQrMime = saved.mime;
      }

      if (body.impactMetrics && typeof body.impactMetrics === 'object') {
        const cleanVal = (v: unknown): string | null => {
          const s = typeof v === 'string' ? v.trim().slice(0, 30) : '';
          return s.length > 0 ? s : null;
        };
        store.config.impactMetrics = {
          peopleSupported: cleanVal(body.impactMetrics.peopleSupported),
          womenSheltered: cleanVal(body.impactMetrics.womenSheltered),
          mealsDistributed: cleanVal(body.impactMetrics.mealsDistributed),
          medicalAssistance: cleanVal(body.impactMetrics.medicalAssistance),
          rehabilitationSupported: cleanVal(body.impactMetrics.rehabilitationSupported),
          lastUpdatedNote: String(body.impactMetrics.lastUpdatedNote || '').trim().slice(0, 120),
        };
      }

      saveStore(store);
      res.json(getPublicConfig(store));
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to update configuration.';
      res.status(400).json({ error: msg });
    }
  });

  app.post('/api/admin/stories', requireAdmin, (req, res) => {
    const body = req.body ?? {};
    const titleEn = String(body.titleEn || '').trim();
    const summaryEn = String(body.summaryEn || '').trim();
    const bodyEn = String(body.bodyEn || '').trim();
    if (!titleEn || !summaryEn || !bodyEn || body.consentVerified !== true) {
      res.status(400).json({
        error: 'Story title, summary, content, and explicit consent verification confirmation are required.',
      });
      return;
    }
    const store = loadStore();
    const slug =
      titleEn
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 60) +
      '-' +
      crypto.randomBytes(2).toString('hex');

    const story: ConsentedStoryRecord = {
      id: crypto.randomUUID(),
      slug,
      titleEn: titleEn.slice(0, 140),
      titleHi: String(body.titleHi || titleEn).trim().slice(0, 140),
      titleMr: String(body.titleMr || titleEn).trim().slice(0, 140),
      summaryEn: summaryEn.slice(0, 300),
      summaryHi: String(body.summaryHi || summaryEn).trim().slice(0, 300),
      summaryMr: String(body.summaryMr || summaryEn).trim().slice(0, 300),
      bodyEn: bodyEn.slice(0, 3000),
      bodyHi: String(body.bodyHi || bodyEn).trim().slice(0, 3000),
      bodyMr: String(body.bodyMr || bodyEn).trim().slice(0, 3000),
      categoryKey: String(body.categoryKey || 'rehabilitation').slice(0, 40),
      publishedDate: new Date().toISOString().slice(0, 10),
      consentVerified: true,
    };

    store.config.consentedStories.unshift(story);
    saveStore(store);
    res.status(201).json(story);
  });

  app.delete('/api/admin/stories/:id', requireAdmin, (req, res) => {
    const store = loadStore();
    store.config.consentedStories = store.config.consentedStories.filter(
      (s) => s.id !== req.params.id,
    );
    saveStore(store);
    res.json({ ok: true });
  });

  // --------------------------------------------------------------------------
  // Frontend Serving (Vite dev middleware in dev, dist/ in production)
  // --------------------------------------------------------------------------
  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    const localUrl = `http://localhost:${PORT}`;
    console.log(`Janiv Beghar Nivara Kendra server listening on ${localUrl}`);
    const shouldOpen =
      !IS_PROD &&
      process.argv.includes('--open') &&
      process.env.NO_OPEN !== 'true' &&
      process.env.DISABLE_HMR !== 'true' &&
      !process.env.CI;
    if (shouldOpen) {
      openBrowserUrl(localUrl);
    }
  });
}

startServer();
