export type LangCode = 'en' | 'hi' | 'mr';

export interface LocalizedText {
  en: string;
  hi: string;
  mr: string;
}

export const SUPPORTED_LANGUAGES: { code: LangCode; label: string; nativeName: string; locale: string }[] = [
  { code: 'en', label: 'EN', nativeName: 'English', locale: 'en_IN' },
  { code: 'hi', label: 'हिंदी', nativeName: 'हिन्दी', locale: 'hi_IN' },
  { code: 'mr', label: 'मराठी', nativeName: 'मराठी', locale: 'mr_IN' },
];

export function t(text: LocalizedText, lang: LangCode): string {
  return text[lang] || text.mr || text.en;
}
