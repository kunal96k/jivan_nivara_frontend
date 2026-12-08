import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildLocalizedPath,
  buildUpiDeepLink,
  detectImageMime,
  filterByCategory,
  formatInr,
  generateDonationReference,
  isValidIndianMobile,
  isValidIndianPinCode,
  isValidOptionalPan,
  normalizeIndianMobile,
  parseLocalizedPath,
  stepCarouselIndex,
  stripBasePath,
  validateContactForm,
  validateDonationLookupInput,
  validateDonationStep1,
  validateNewsletterEmail,
  validatePaymentReferenceStep,
  validateScreenshotFile,
  validateVolunteerForm,
  withBasePath,
} from './ngoLogic';

test('Indian mobile validation supports +91, 0 prefix, spaces, and rejects invalid numbers', () => {
  assert.equal(normalizeIndianMobile('094209 04335'), '9420904335');
  assert.equal(normalizeIndianMobile('+91 9420904335'), '9420904335');
  assert.equal(normalizeIndianMobile('+91 8421112489'), '8421112489');
  assert.equal(isValidIndianMobile('+91-9876543210'), true);
  assert.equal(isValidIndianMobile('1234567890'), false);
  assert.equal(isValidIndianMobile('98765'), false);
});

test('PIN code and optional PAN validation behave strictly', () => {
  assert.equal(isValidIndianPinCode('422001'), true);
  assert.equal(isValidIndianPinCode(''), true);
  assert.equal(isValidIndianPinCode('022001'), false);
  assert.equal(isValidIndianPinCode('4220'), false);

  assert.equal(isValidOptionalPan(''), true);
  assert.equal(isValidOptionalPan('ABCDE1234F'), true);
  assert.equal(isValidOptionalPan('INVALID123'), false);
});

test('formatInr formats Indian rupee groupings accurately', () => {
  assert.equal(formatInr(501), '₹501');
  assert.equal(formatInr(1001), '₹1,001');
  assert.equal(formatInr(100000), '₹1,00,000');
});

test('UPI deep link is only built for valid configured UPI IDs', () => {
  assert.equal(
    buildUpiDeepLink({ upiId: '', payeeName: 'Janiv Beghar Nivara Kendra', amount: 501 }),
    null,
  );
  assert.equal(
    buildUpiDeepLink({ upiId: 'not-a-upi-id', payeeName: 'Janiv', amount: 501 }),
    null,
  );
  const link = buildUpiDeepLink({
    upiId: 'janbandhilakisanstha@sbi',
    payeeName: 'Janiv Beghar Nivara Kendra',
    amount: 501,
  });
  assert.ok(link?.startsWith('upi://pay?'));
  assert.ok(link?.includes('pa=janbandhilakisanstha%40sbi'));
  assert.ok(link?.includes('am=501'));
  assert.ok(link?.includes('cu=INR'));
});

test('Localized path parsing and building preserve routes across EN, HI, MR', () => {
  assert.deepEqual(parseLocalizedPath('/'), { lang: 'mr', basePath: '/', explicitLang: false });
  assert.deepEqual(parseLocalizedPath('/hi/donate-now'), {
    lang: 'hi',
    basePath: '/donate-now',
    explicitLang: true,
  });
  assert.deepEqual(parseLocalizedPath('/en/programs/safe-shelter/'), {
    lang: 'en',
    basePath: '/programs/safe-shelter',
    explicitLang: true,
  });
  assert.deepEqual(parseLocalizedPath('/mr/about'), {
    lang: 'mr',
    basePath: '/about',
    explicitLang: true,
  });
  assert.equal(buildLocalizedPath('/about', 'mr'), '/about');
  assert.equal(buildLocalizedPath('/about', 'hi'), '/hi/about');
  assert.equal(buildLocalizedPath('/about', 'en'), '/en/about');
  assert.equal(buildLocalizedPath('/', 'en'), '/en');

  assert.equal(stripBasePath('/jivan_nivara_frontend/', '/jivan_nivara_frontend/'), '/');
  assert.equal(stripBasePath('/jivan_nivara_frontend', '/jivan_nivara_frontend/'), '/');
  assert.equal(stripBasePath('/jivan_nivara_frontend/hi/about', '/jivan_nivara_frontend/'), '/hi/about');
  assert.equal(stripBasePath('/jivan_nivara_frontend_other', '/jivan_nivara_frontend/'), '/jivan_nivara_frontend_other');
  assert.equal(withBasePath('/', '/jivan_nivara_frontend/'), '/jivan_nivara_frontend/');
  assert.equal(withBasePath('/hi/about', '/jivan_nivara_frontend/'), '/jivan_nivara_frontend/hi/about');
  assert.equal(withBasePath('/about', '/'), '/about');
});

test('Donation Step 1 and Step 4 validations return localized errors and pass on valid data', () => {
  const badStep1 = validateDonationStep1(
    {
      fullName: 'A',
      mobile: '12345',
      email: 'bad',
      amount: 0,
      purpose: '',
      address: 'Na',
      city: '',
      state: '',
    },
    'mr',
  );
  assert.equal(badStep1.valid, false);
  assert.ok(badStep1.errors.fullName?.includes('नाव'));
  assert.ok(badStep1.errors.mobile?.includes('मोबाईल'));

  const okFullNameOnlyStep1 = validateDonationStep1({
    fullName: 'Suresh Patil',
    mobile: '',
    email: '',
    amount: 501,
    purpose: '',
    address: '',
    city: '',
    state: '',
    pinCode: '',
    pan: '',
  });
  assert.equal(okFullNameOnlyStep1.valid, true);

  const okStep1 = validateDonationStep1({
    fullName: 'Suresh Patil',
    mobile: '+91 9420904335',
    email: 'suresh@example.in',
    amount: 501,
    purpose: 'safe-shelter',
    address: 'College Road, Nashik',
    city: 'Nashik',
    state: 'Maharashtra',
    pinCode: '422005',
  });
  assert.equal(okStep1.valid, true);

  const badStep4 = validatePaymentReferenceStep({
    transactionId: '12',
    paymentDate: 'not-a-date',
    amount: 501,
  });
  assert.equal(badStep4.valid, false);
  assert.ok(badStep4.errors.transactionId);
  assert.ok(badStep4.errors.paymentDate);

  const okEmptyOptionalStep4 = validatePaymentReferenceStep({
    transactionId: '',
    paymentDate: '',
    amount: 501,
  });
  assert.equal(okEmptyOptionalStep4.valid, true);

  const okStep4 = validatePaymentReferenceStep({
    transactionId: '433219847102',
    paymentDate: '2026-11-30',
    amount: 501,
  });
  assert.equal(okStep4.valid, true);
});

test('Screenshot file validation and binary magic byte verification reject non-images and oversized files', () => {
  assert.equal(validateScreenshotFile({ type: 'image/png', size: 1024 * 1024 }, 5), null);
  assert.ok(validateScreenshotFile({ type: 'image/svg+xml', size: 1024 }, 5));
  assert.ok(validateScreenshotFile({ type: 'image/jpeg', size: 6 * 1024 * 1024 }, 5));

  const pngBytes = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0]);
  const jpgBytes = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0, 0, 0, 0, 0, 0, 0, 0]);
  const webpBytes = new Uint8Array([
    0x52, 0x49, 0x46, 0x46, 0, 0, 0, 0, 0x57, 0x45, 0x42, 0x50,
  ]);
  const htmlBytes = new TextEncoder().encode('<script>alert(1)</script>');

  assert.equal(detectImageMime(pngBytes), 'image/png');
  assert.equal(detectImageMime(jpgBytes), 'image/jpeg');
  assert.equal(detectImageMime(webpBytes), 'image/webp');
  assert.equal(detectImageMime(htmlBytes), null);
});

test('Contact, volunteer, newsletter validation, reference ID, and carousel helpers work cleanly', () => {
  assert.equal(validateNewsletterEmail('invalid', 'hi').valid, false);
  assert.equal(validateNewsletterEmail('donor@nashik.in', 'en').valid, true);

  assert.equal(validateContactForm({ name: 'Anita Kulkarni' }).valid, true);
  assert.equal(validateContactForm({ name: 'A' }).valid, false);

  assert.equal(
    validateContactForm({
      name: 'Anita Kulkarni',
      mobile: '9822012345',
      email: 'anita@example.in',
      subject: 'Food donation',
      message: 'We would like to donate food grains in Nashik.',
    }).valid,
    true,
  );

  assert.equal(validateVolunteerForm({ fullName: 'Prakash Deshmukh' }).valid, true);
  assert.equal(validateVolunteerForm({ fullName: '' }).valid, false);

  assert.equal(
    validateVolunteerForm({
      fullName: 'Prakash Deshmukh',
      mobile: '+91 98220 54321',
      email: 'prakash@example.in',
      city: 'Nashik',
      pinCode: '422001',
      areaOfSupport: 'Food distribution',
    }).valid,
    true,
  );

  assert.equal(validateDonationLookupInput({ ref: 'JBNK-20261203-ABCDE' }).valid, true);
  assert.equal(validateDonationLookupInput({ ref: 'JBNK-20261203-ABCDE', mobile: '' }).valid, true);
  assert.equal(validateDonationLookupInput({ ref: 'JBNK-20261203-ABCDE', mobile: '9420904335' }).valid, true);
  assert.equal(validateDonationLookupInput({ ref: '', mobile: '8421112489' }).valid, false);
  assert.equal(validateDonationLookupInput({ ref: 'JBNK-20261203-ABCDE', mobile: '123' }).valid, false);

  const ref = generateDonationReference(Date.UTC(2026, 10, 30), 'A1B2C');
  assert.equal(ref, 'JBNK-20261130-A1B2C');

  assert.equal(stepCarouselIndex(0, -1, 4), 3);
  assert.equal(
    filterByCategory([{ categoryKey: 'care' }, { categoryKey: 'shelter' }], 'shelter').length,
    1,
  );
});
