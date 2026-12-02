import { Link, useRouter } from '../context/RouterContext';
import { LEGAL_DOCS, VERIFIED_ORG } from '../data/siteData';
import { t } from '../i18n/types';
import { NotFoundPage } from './NotFoundPage';

export function LegalPage({
  docKey,
}: {
  docKey: 'privacy-policy' | 'terms-of-use' | 'cookie-policy';
}) {
  const { lang } = useRouter();
  const doc = LEGAL_DOCS[docKey];
  if (!doc) return <NotFoundPage />;

  return (
    <div className="bg-white text-[#1f1f1f] pt-[124px] pb-[120px]">
      <div className="max-w-[820px] mx-auto px-5 sm:px-8">
        <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#c85a38]">
          {t(
            {
              en: 'GOVERNANCE & POLICY',
              hi: 'नीति एवं पारदर्शिता',
              mr: 'धोरणे व पारदर्शकता',
            },
            lang,
          )}
        </p>
        <h1 className="mt-3 text-[40px] sm:text-[52px] font-bold leading-[1.08] tracking-[-0.03em]">
          {t(doc.title, lang)}
        </h1>
        <p className="mt-4 text-[17px] leading-[1.6] text-[#555555]">
          {t(doc.subtitle, lang)}
        </p>
        <p className="mt-3 text-[13px] text-[#777777]">
          {VERIFIED_ORG.englishName} ({VERIFIED_ORG.operatingOrgEnglish}) · {VERIFIED_ORG.fullAddress}
        </p>

        <div className="mt-10 pt-8 border-t border-black/10 space-y-8">
          {doc.sections.map((section) => (
            <section key={section.heading.en}>
              <h2 className="text-[22px] font-bold text-[#1f1f1f] tracking-[-0.02em]">
                {t(section.heading, lang)}
              </h2>
              <p className="mt-3 text-[16px] leading-[1.75] text-[#444444]">
                {t(section.body, lang)}
              </p>
            </section>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-black/10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-4 text-[14px]">
            <Link
              to="/legal/privacy-policy"
              className={`hover:text-[#c85a38] ${docKey === 'privacy-policy' ? 'font-semibold text-[#1f1f1f]' : 'text-[#666666]'}`}
            >
              {t(LEGAL_DOCS['privacy-policy'].title, lang)}
            </Link>
            <Link
              to="/legal/terms-of-use"
              className={`hover:text-[#c85a38] ${docKey === 'terms-of-use' ? 'font-semibold text-[#1f1f1f]' : 'text-[#666666]'}`}
            >
              {t(LEGAL_DOCS['terms-of-use'].title, lang)}
            </Link>
            <Link
              to="/legal/cookie-policy"
              className={`hover:text-[#c85a38] ${docKey === 'cookie-policy' ? 'font-semibold text-[#1f1f1f]' : 'text-[#666666]'}`}
            >
              {t(LEGAL_DOCS['cookie-policy'].title, lang)}
            </Link>
          </div>
          <Link
            to="/contact"
            className="text-[14px] font-semibold text-[#c85a38] hover:underline"
          >
            {t({ en: 'Contact our Nashik office →', hi: 'नाशिक कार्यालय से संपर्क करें →', mr: 'नाशिक कार्यालयाशी संपर्क साधा →' }, lang)}
          </Link>
        </div>
      </div>
    </div>
  );
}
