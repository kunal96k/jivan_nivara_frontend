import type { LangCode } from '../i18n/types';

export type DonationStatus = 'Pending Verification' | 'Verified' | 'Rejected';

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export const SUGGESTED_DONATION_AMOUNTS_INR = [101, 251, 501, 1001, 2501, 5001] as const;

export const ALLOWED_SCREENSHOT_MIMES = ['image/jpeg', 'image/png', 'image/webp'] as const;

export const INDIAN_STATES = [
  'Maharashtra',
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Delhi (NCT)',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jammu and Kashmir',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Puducherry',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Ladakh',
  'Lakshadweep',
  'Andaman and Nicobar Islands',
] as const;

export function formatInr(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return `₹${safe.toLocaleString('en-IN')}`;
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

/**
 * Normalizes an Indian mobile number supporting formats such as:
 * "9322963607", "093229 63607", "+91 93229 63607", "91-9322963607"
 * Returns 10-digit canonical number if valid, otherwise null.
 */
export function normalizeIndianMobile(raw: string): string | null {
  const digits = raw.replace(/[^\d]/g, '');
  let ten = digits;
  if (digits.length === 12 && digits.startsWith('91')) {
    ten = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith('0')) {
    ten = digits.slice(1);
  }
  if (/^[6-9]\d{9}$/.test(ten)) {
    return ten;
  }
  return null;
}

export function isValidIndianMobile(raw: string): boolean {
  return normalizeIndianMobile(raw) !== null;
}

export function isValidIndianPinCode(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return true;
  return /^[1-9]\d{5}$/.test(trimmed);
}

export function isValidOptionalPan(raw: string): boolean {
  const trimmed = raw.trim().toUpperCase();
  if (!trimmed) return true;
  return /^[A-Z]{5}\d{4}[A-Z]$/.test(trimmed);
}

export function validateNewsletterEmail(email: string, lang: LangCode = 'en'): ValidationResult {
  const trimmed = email.trim();
  if (!trimmed) {
    return {
      valid: false,
      errors: {
        email:
          lang === 'hi'
            ? 'कृपया अपना ईमेल पता दर्ज करें।'
            : lang === 'mr'
              ? 'कृपया तुमचा ईमेल पत्ता लिहा.'
              : 'Please enter your email address.',
      },
    };
  }
  if (!isValidEmail(trimmed)) {
    return {
      valid: false,
      errors: {
        email:
          lang === 'hi'
            ? 'कृपया एक मान्य ईमेल पता दर्ज करें।'
            : lang === 'mr'
              ? 'कृपया वैध ईमेल पत्ता लिहा.'
              : 'Please enter a valid email address.',
      },
    };
  }
  return { valid: true, errors: {} };
}

export function validateContactForm(
  input: {
    name: string;
    mobile: string;
    email: string;
    subject: string;
    message: string;
  },
  lang: LangCode = 'en',
): ValidationResult {
  const errors: Record<string, string> = {};
  if (input.name.trim().length < 2) {
    errors.name =
      lang === 'hi'
        ? 'कृपया अपना पूरा नाम दर्ज करें।'
        : lang === 'mr'
          ? 'कृपया तुमचे पूर्ण नाव लिहा.'
          : 'Please enter your full name.';
  }
  if (!isValidIndianMobile(input.mobile)) {
    errors.mobile =
      lang === 'hi'
        ? 'कृपया मान्य 10 अंकों का भारतीय मोबाइल नंबर दर्ज करें (+91 समर्थित)।'
        : lang === 'mr'
          ? 'कृपया वैध १० अंकी भारतीय मोबाईल नंबर लिहा (+91 समर्थित).'
          : 'Please enter a valid 10-digit Indian mobile number (+91 supported).';
  }
  if (!isValidEmail(input.email)) {
    errors.email =
      lang === 'hi'
        ? 'कृपया मान्य ईमेल पता दर्ज करें।'
        : lang === 'mr'
          ? 'कृपया वैध ईमेल पत्ता लिहा.'
          : 'Please enter a valid email address.';
  }
  if (input.subject.trim().length < 3) {
    errors.subject =
      lang === 'hi'
        ? 'कृपया विषय लिखें।'
        : lang === 'mr'
          ? 'कृपया विषय लिहा.'
          : 'Please enter a subject.';
  }
  if (input.message.trim().length < 10) {
    errors.message =
      lang === 'hi'
        ? 'कृपया कम से कम 10 अक्षरों का संदेश लिखें।'
        : lang === 'mr'
          ? 'कृपया किमान १० अक्षरांचा संदेश लिहा.'
          : 'Please enter a message of at least 10 characters.';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateVolunteerForm(
  input: {
    fullName: string;
    mobile: string;
    email: string;
    city: string;
    pinCode?: string;
    areaOfSupport: string;
  },
  lang: LangCode = 'en',
): ValidationResult {
  const errors: Record<string, string> = {};
  if (input.fullName.trim().length < 2) {
    errors.fullName =
      lang === 'hi'
        ? 'कृपया अपना पूरा नाम दर्ज करें।'
        : lang === 'mr'
          ? 'कृपया तुमचे पूर्ण नाव लिहा.'
          : 'Please enter your full name.';
  }
  if (!isValidIndianMobile(input.mobile)) {
    errors.mobile =
      lang === 'hi'
        ? 'कृपया मान्य 10 अंकों का भारतीय मोबाइल नंबर दर्ज करें (+91 समर्थित)।'
        : lang === 'mr'
          ? 'कृपया वैध १० अंकी भारतीय मोबाईल नंबर लिहा (+91 समर्थित).'
          : 'Please enter a valid 10-digit Indian mobile number (+91 supported).';
  }
  if (!isValidEmail(input.email)) {
    errors.email =
      lang === 'hi'
        ? 'कृपया मान्य ईमेल पता दर्ज करें।'
        : lang === 'mr'
          ? 'कृपया वैध ईमेल पत्ता लिहा.'
          : 'Please enter a valid email address.';
  }
  if (input.city.trim().length < 2) {
    errors.city =
      lang === 'hi'
        ? 'कृपया अपना शहर दर्ज करें।'
        : lang === 'mr'
          ? 'कृपया तुमचे शहर लिहा.'
          : 'Please enter your city.';
  }
  if (input.pinCode && !isValidIndianPinCode(input.pinCode)) {
    errors.pinCode =
      lang === 'hi'
        ? 'कृपया मान्य 6 अंकों का पिन कोड दर्ज करें।'
        : lang === 'mr'
          ? 'कृपया वैध ६ अंकी पिन कोड लिहा.'
          : 'Please enter a valid 6-digit PIN code.';
  }
  if (!input.areaOfSupport.trim()) {
    errors.areaOfSupport =
      lang === 'hi'
        ? 'कृपया सेवा का क्षेत्र चुनें।'
        : lang === 'mr'
          ? 'कृपया स्वयंसेवेचे क्षेत्र निवडा.'
          : 'Please select an area of support.';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateDonationStep1(
  input: {
    fullName: string;
    mobile: string;
    email: string;
    amount: number;
    purpose: string;
    address: string;
    city: string;
    state: string;
    pinCode?: string;
    pan?: string;
  },
  lang: LangCode = 'en',
): ValidationResult {
  const errors: Record<string, string> = {};
  if (input.fullName.trim().length < 2) {
    errors.fullName =
      lang === 'hi'
        ? 'कृपया अपना पूरा नाम दर्ज करें।'
        : lang === 'mr'
          ? 'कृपया तुमचे पूर्ण नाव लिहा.'
          : 'Please enter your full name.';
  }
  if (!isValidIndianMobile(input.mobile)) {
    errors.mobile =
      lang === 'hi'
        ? 'कृपया मान्य 10 अंकों का भारतीय मोबाइल नंबर दर्ज करें (+91 समर्थित)।'
        : lang === 'mr'
          ? 'कृपया वैध १० अंकी भारतीय मोबाईल नंबर लिहा (+91 समर्थित).'
          : 'Please enter a valid 10-digit Indian mobile number (+91 supported).';
  }
  if (!isValidEmail(input.email)) {
    errors.email =
      lang === 'hi'
        ? 'कृपया मान्य ईमेल पता दर्ज करें।'
        : lang === 'mr'
          ? 'कृपया वैध ईमेल पत्ता लिहा.'
          : 'Please enter a valid email address.';
  }
  if (!Number.isFinite(input.amount) || input.amount < 10) {
    errors.amount =
      lang === 'hi'
        ? 'कृपया मान्य दान राशि दर्ज करें (न्यूनतम ₹10)।'
        : lang === 'mr'
          ? 'कृपया वैध देणगी रक्कम लिहा (किमान ₹१०).'
          : 'Please enter a valid donation amount (minimum ₹10).';
  }
  if (!input.purpose.trim()) {
    errors.purpose =
      lang === 'hi'
        ? 'कृपया दान का उद्देश्य चुनें।'
        : lang === 'mr'
          ? 'कृपया देणगीचा उद्देश निवडा.'
          : 'Please select your donation purpose.';
  }
  if (input.address.trim().length < 5) {
    errors.address =
      lang === 'hi'
        ? 'कृपया अपना पूरा पता दर्ज करें।'
        : lang === 'mr'
          ? 'कृपया तुमचा पूर्ण पत्ता लिहा.'
          : 'Please enter your full address.';
  }
  if (input.city.trim().length < 2) {
    errors.city =
      lang === 'hi'
        ? 'कृपया अपना शहर दर्ज करें।'
        : lang === 'mr'
          ? 'कृपया तुमचे शहर लिहा.'
          : 'Please enter your city.';
  }
  if (!input.state.trim()) {
    errors.state =
      lang === 'hi'
        ? 'कृपया अपना राज्य चुनें।'
        : lang === 'mr'
          ? 'कृपया तुमचे राज्य निवडा.'
          : 'Please select your state.';
  }
  if (input.pinCode && !isValidIndianPinCode(input.pinCode)) {
    errors.pinCode =
      lang === 'hi'
        ? 'कृपया मान्य 6 अंकों का पिन कोड दर्ज करें।'
        : lang === 'mr'
          ? 'कृपया वैध ६ अंकी पिन कोड लिहा.'
          : 'Please enter a valid 6-digit PIN code.';
  }
  if (input.pan && !isValidOptionalPan(input.pan)) {
    errors.pan =
      lang === 'hi'
        ? 'यदि दर्ज किया गया है, तो पैन प्रारूप ABCDE1234F जैसा होना चाहिए।'
        : lang === 'mr'
          ? 'पॅन क्रमांक दिल्यास तो ABCDE1234F या स्वरूपात असावा.'
          : 'If provided, PAN must match format ABCDE1234F.';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

export function validatePaymentReferenceStep(
  input: {
    transactionId: string;
    paymentDate: string;
    amount: number;
  },
  lang: LangCode = 'en',
): ValidationResult {
  const errors: Record<string, string> = {};
  const cleanedUtr = input.transactionId.trim();
  if (!/^[A-Za-z0-9\-_]{6,40}$/.test(cleanedUtr)) {
    errors.transactionId =
      lang === 'hi'
        ? 'कृपया मान्य ट्रांज़ैक्शन आईडी / यूटीआर नंबर दर्ज करें (6–40 अक्षर या अंक)।'
        : lang === 'mr'
          ? 'कृपया वैध ट्रान्झॅक्शन आयडी / यूटीआर क्रमांक लिहा (६ ते ४० अक्षरे किंवा अंक).'
          : 'Please enter a valid Transaction ID / UTR Number (6–40 letters or digits).';
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.paymentDate.trim())) {
    errors.paymentDate =
      lang === 'hi'
        ? 'कृपया भुगतान की तारीख चुनें।'
        : lang === 'mr'
          ? 'कृपया पेमेंटची तारीख निवडा.'
          : 'Please select the payment date.';
  }
  if (!Number.isFinite(input.amount) || input.amount < 10) {
    errors.amount =
      lang === 'hi'
        ? 'कृपया मान्य दान राशि दर्ज करें।'
        : lang === 'mr'
          ? 'कृपया वैध देणगी रक्कम लिहा.'
          : 'Please enter a valid donation amount.';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateScreenshotFile(
  file: { type: string; size: number },
  maxSizeMb: number = 5,
  lang: LangCode = 'en',
): string | null {
  const normalizedType = file.type === 'image/jpg' ? 'image/jpeg' : file.type;
  if (!(ALLOWED_SCREENSHOT_MIMES as readonly string[]).includes(normalizedType)) {
    return lang === 'hi'
      ? 'केवल JPG, JPEG, PNG या WEBP फ़ाइलें स्वीकार्य हैं।'
      : lang === 'mr'
        ? 'फक्त JPG, JPEG, PNG किंवा WEBP फाईल्स स्वीकारल्या जातात.'
        : 'Only JPG, JPEG, PNG, or WEBP image files are accepted.';
  }
  const maxBytes = Math.max(1, maxSizeMb) * 1024 * 1024;
  if (file.size > maxBytes) {
    return lang === 'hi'
      ? `फ़ाइल का आकार ${maxSizeMb} MB से कम होना चाहिए।`
      : lang === 'mr'
        ? `फाईलचा आकार ${maxSizeMb} MB पेक्षा कमी असावा.`
        : `Screenshot file size must be under ${maxSizeMb} MB.`;
  }
  return null;
}

/**
 * Inspects binary header magic bytes to verify genuine JPEG, PNG, or WEBP image payloads.
 */
export function detectImageMime(bytes: Uint8Array): 'image/jpeg' | 'image/png' | 'image/webp' | null {
  if (bytes.length < 12) return null;
  // JPEG: FF D8 FF
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return 'image/jpeg';
  }
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a
  ) {
    return 'image/png';
  }
  // WEBP: RIFF .... WEBP
  if (
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return 'image/webp';
  }
  return null;
}

export function buildUpiDeepLink(params: {
  upiId: string;
  payeeName: string;
  amount: number;
  note?: string;
}): string | null {
  const upi = params.upiId.trim();
  if (!upi || !/^[a-zA-Z0-9._-]{2,}@[a-zA-Z0-9._-]{2,}$/.test(upi)) {
    return null;
  }
  const safeAmount = Math.max(1, Math.round(params.amount));
  const query = new URLSearchParams({
    pa: upi,
    pn: params.payeeName.trim(),
    am: String(safeAmount),
    cu: 'INR',
    tn: (params.note || 'Donation to Janiv Beghar Nivara Kendra').slice(0, 60),
  });
  return `upi://pay?${query.toString()}`;
}

export function generateDonationReference(seedTimestamp: number, randomHex: string = ''): string {
  const dateObj = new Date(seedTimestamp);
  const yyyy = dateObj.getUTCFullYear();
  const mm = String(dateObj.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(dateObj.getUTCDate()).padStart(2, '0');
  const suffix = (randomHex || Math.abs(Math.floor(seedTimestamp)).toString(36))
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(-5)
    .padStart(5, '0');
  return `JBNK-${yyyy}${mm}${dd}-${suffix}`;
}

export function parseLocalizedPath(rawPath: string): { lang: LangCode; basePath: string; explicitLang: boolean } {
  const cleaned = (rawPath || '/').replace(/\/+$/, '') || '/';
  const segments = cleaned.split('/').filter(Boolean);
  if (segments.length > 0 && (segments[0] === 'en' || segments[0] === 'hi' || segments[0] === 'mr')) {
    const lang = segments[0] as LangCode;
    const rest = '/' + segments.slice(1).join('/');
    return { lang, basePath: rest === '/' ? '/' : rest, explicitLang: true };
  }
  return { lang: 'en', basePath: cleaned, explicitLang: false };
}

export function buildLocalizedPath(basePath: string, lang: LangCode): string {
  const normalizedBase = (basePath || '/').startsWith('/') ? basePath : `/${basePath}`;
  const cleanedBase = normalizedBase.replace(/\/+$/, '') || '/';
  if (lang === 'en') {
    return cleanedBase;
  }
  return cleanedBase === '/' ? `/${lang}` : `/${lang}${cleanedBase}`;
}

export function stepCarouselIndex(current: number, delta: number, total: number): number {
  if (total <= 0) return 0;
  return (current + delta + total) % total;
}

export function filterByCategory<T extends { categoryKey: string }>(
  items: T[],
  categoryKey: string,
): T[] {
  if (!categoryKey || categoryKey.toLowerCase() === 'all') return items;
  return items.filter((item) => item.categoryKey.toLowerCase() === categoryKey.toLowerCase());
}
