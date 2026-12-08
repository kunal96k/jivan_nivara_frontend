import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { detectImageMime, type DonationStatus } from '../src/utils/ngoLogic';

export interface DonationRecord {
  id: string;
  referenceNumber: string;
  fullName: string;
  mobile: string;
  email: string;
  amount: number;
  frequency: 'once' | 'monthly';
  purpose: string;
  address: string;
  city: string;
  state: string;
  pinCode: string;
  pan: string;
  message: string;
  transactionId: string;
  paymentDate: string;
  paymentMethod: 'UPI';
  screenshotFilename: string | null;
  screenshotMime: string | null;
  status: DonationStatus;
  adminRemark: string;
  createdAt: string;
  verifiedAt: string | null;
}

export interface VolunteerSubmission {
  id: string;
  fullName: string;
  mobile: string;
  email: string;
  city: string;
  pinCode: string;
  areaOfSupport: string;
  availability: string;
  message: string;
  preferredLanguage: string;
  createdAt: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  mobile: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  createdAt: string;
}

export interface ImpactMetricsConfig {
  peopleSupported: string | null;
  womenSheltered: string | null;
  mealsDistributed: string | null;
  medicalAssistance: string | null;
  rehabilitationSupported: string | null;
  lastUpdatedNote: string;
}

export interface ConsentedStoryRecord {
  id: string;
  slug: string;
  titleEn: string;
  titleHi: string;
  titleMr: string;
  summaryEn: string;
  summaryHi: string;
  summaryMr: string;
  bodyEn: string;
  bodyHi: string;
  bodyMr: string;
  categoryKey: string;
  publishedDate: string;
  consentVerified: boolean;
}

export interface PublicSiteConfig {
  upiId: string;
  upiQrImageUrl: string | null;
  officialEmail: string;
  maxScreenshotSizeMb: number;
  monthlyRecurringEnabled: boolean;
  impactMetrics: ImpactMetricsConfig;
  consentedStories: ConsentedStoryRecord[];
}

interface AdminCredential {
  salt: string;
  hash: string;
  createdAt: string;
}

interface StoreData {
  adminCredential: AdminCredential | null;
  config: {
    upiId: string;
    upiQrFilename: string | null;
    upiQrMime: string | null;
    officialEmail: string;
    maxScreenshotSizeMb: number;
    monthlyRecurringEnabled: boolean;
    impactMetrics: ImpactMetricsConfig;
    consentedStories: ConsentedStoryRecord[];
  };
  donations: DonationRecord[];
  volunteers: VolunteerSubmission[];
  contacts: ContactSubmission[];
  newsletter: NewsletterSubscriber[];
}

export const DATA_DIR = path.resolve(process.cwd(), 'data');
export const UPLOADS_DIR = path.resolve(DATA_DIR, 'uploads');
const STORE_PATH = path.resolve(DATA_DIR, 'store.json');

const DEFAULT_STORE: StoreData = {
  adminCredential: null,
  config: {
    upiId: 'janbandhilakisanstha@sbi',
    upiQrFilename: null,
    upiQrMime: null,
    officialEmail: '',
    maxScreenshotSizeMb: 5,
    monthlyRecurringEnabled: false,
    impactMetrics: {
      peopleSupported: null,
      womenSheltered: null,
      mealsDistributed: null,
      medicalAssistance: null,
      rehabilitationSupported: null,
      lastUpdatedNote: '',
    },
    consentedStories: [],
  },
  donations: [],
  volunteers: [],
  contacts: [],
  newsletter: [],
};

function ensureStorageDirs(): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

export function loadStore(): StoreData {
  ensureStorageDirs();
  if (!fs.existsSync(STORE_PATH)) {
    fs.writeFileSync(STORE_PATH, JSON.stringify(DEFAULT_STORE, null, 2), 'utf8');
    return structuredClone(DEFAULT_STORE);
  }
  try {
    const raw = fs.readFileSync(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<StoreData>;
    return {
      adminCredential: parsed.adminCredential ?? null,
      config: {
        ...DEFAULT_STORE.config,
        ...(parsed.config ?? {}),
        impactMetrics: {
          ...DEFAULT_STORE.config.impactMetrics,
          ...(parsed.config?.impactMetrics ?? {}),
        },
        consentedStories: Array.isArray(parsed.config?.consentedStories)
          ? parsed.config.consentedStories
          : [],
      },
      donations: Array.isArray(parsed.donations) ? parsed.donations : [],
      volunteers: Array.isArray(parsed.volunteers) ? parsed.volunteers : [],
      contacts: Array.isArray(parsed.contacts) ? parsed.contacts : [],
      newsletter: Array.isArray(parsed.newsletter) ? parsed.newsletter : [],
    };
  } catch {
    return structuredClone(DEFAULT_STORE);
  }
}

export function saveStore(data: StoreData): void {
  ensureStorageDirs();
  const tmpPath = `${STORE_PATH}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmpPath, STORE_PATH);
}

export function getPublicConfig(store: StoreData): PublicSiteConfig {
  return {
    upiId: store.config.upiId,
    upiQrImageUrl: store.config.upiQrFilename ? '/api/config/upi-qr' : null,
    officialEmail: store.config.officialEmail,
    maxScreenshotSizeMb: store.config.maxScreenshotSizeMb || 5,
    monthlyRecurringEnabled: Boolean(store.config.monthlyRecurringEnabled),
    impactMetrics: store.config.impactMetrics,
    consentedStories: store.config.consentedStories.filter((s) => s.consentVerified),
  };
}

export function hashPassword(password: string, saltHex?: string): { salt: string; hash: string } {
  const salt = saltHex || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return { salt, hash: derived };
}

export function verifyPassword(password: string, salt: string, expectedHash: string): boolean {
  const derived = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(expectedHash, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

export function verifyTimingSafeString(candidate: string, expected: string): boolean {
  const a = crypto.createHash('sha256').update(candidate).digest();
  const b = crypto.createHash('sha256').update(expected).digest();
  return crypto.timingSafeEqual(a, b);
}

interface SessionEntry {
  token: string;
  expiresAt: number;
}

const activeSessions = new Map<string, SessionEntry>();
const SESSION_TTL_MS = 1000 * 60 * 60 * 8; // 8 hours

export function createAdminSession(): string {
  const token = crypto.randomBytes(32).toString('hex');
  activeSessions.set(token, { token, expiresAt: Date.now() + SESSION_TTL_MS });
  return token;
}

export function validateAdminSession(token: string | undefined): boolean {
  if (!token) return false;
  const entry = activeSessions.get(token);
  if (!entry) return false;
  if (Date.now() > entry.expiresAt) {
    activeSessions.delete(token);
    return false;
  }
  return true;
}

export function revokeAdminSession(token: string | undefined): void {
  if (token) activeSessions.delete(token);
}

export function decodeAndSaveImageUpload(
  dataUrlOrBase64: string,
  maxSizeMb: number,
  prefix: string,
): { filename: string; mime: 'image/jpeg' | 'image/png' | 'image/webp' } {
  ensureStorageDirs();
  const trimmed = dataUrlOrBase64.trim();
  const base64Body = trimmed.includes(',') ? trimmed.slice(trimmed.indexOf(',') + 1) : trimmed;
  if (!/^[A-Za-z0-9+/=\r\n]+$/.test(base64Body)) {
    throw new Error('Invalid image encoding.');
  }
  const buffer = Buffer.from(base64Body, 'base64');
  const maxBytes = Math.max(1, maxSizeMb) * 1024 * 1024;
  if (buffer.length === 0 || buffer.length > maxBytes) {
    throw new Error(`Image file must be between 1 byte and ${maxSizeMb} MB.`);
  }
  const detectedMime = detectImageMime(new Uint8Array(buffer.subarray(0, 16)));
  if (!detectedMime) {
    throw new Error('Only genuine JPG, PNG, or WEBP image files are accepted.');
  }
  const ext = detectedMime === 'image/png' ? 'png' : detectedMime === 'image/webp' ? 'webp' : 'jpg';
  const safePrefix = prefix.replace(/[^a-z0-9_-]/gi, '');
  const filename = `${safePrefix}-${crypto.randomUUID()}.${ext}`;
  const targetPath = path.resolve(UPLOADS_DIR, filename);
  if (!targetPath.startsWith(UPLOADS_DIR + path.sep)) {
    throw new Error('Invalid upload target path.');
  }
  fs.writeFileSync(targetPath, buffer);
  return { filename, mime: detectedMime };
}

export function resolveConfinedUploadPath(filename: string): string | null {
  if (!filename || filename.includes('/') || filename.includes('\\') || filename.includes('..')) {
    return null;
  }
  const resolved = path.resolve(UPLOADS_DIR, filename);
  if (!resolved.startsWith(UPLOADS_DIR + path.sep)) {
    return null;
  }
  if (!fs.existsSync(resolved)) {
    return null;
  }
  return resolved;
}
