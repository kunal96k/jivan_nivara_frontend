import { Link, useRouter } from '../context/RouterContext';
import { t } from '../i18n/types';
import { UI } from '../i18n/uiStrings';

export function NotFoundPage() {
  const { lang } = useRouter();

  return (
    <section className="bg-white text-[#1f1f1f] min-h-[76vh] pt-[140px] pb-[120px] flex items-center">
      <div className="max-w-[720px] mx-auto px-5 sm:px-8 text-center">
        <span className="inline-block bg-[#f1c777] text-[#1f1f1f] text-[12px] font-semibold uppercase tracking-[0.08em] px-4 py-1.5 rounded-full">
          404
        </span>
        <h1 className="mt-6 text-[48px] sm:text-[72px] font-bold leading-none tracking-[-0.04em]">
          {t(
            {
              en: 'Page Not Found',
              hi: 'पृष्ठ नहीं मिला',
              mr: 'पृष्ठ सापडले नाही',
            },
            lang,
          )}
        </h1>
        <p className="mt-5 text-[16px] sm:text-[18px] leading-[1.6] text-[#555555]">
          {t(
            {
              en: 'The page you are looking for may have moved or does not exist. You can explore our shelter services in Nashik or return to the Janiv Beghar Nivara Kendra homepage.',
              hi: 'आप जिस पृष्ठ को खोज रहे हैं वह शायद हटा दिया गया है या उपलब्ध नहीं है। आप नाशिक स्थित जाणीव बेघर निवारा केंद्र की सेवाएँ देख सकते हैं या मुख्य पृष्ठ पर लौट सकते हैं।',
              mr: 'तुम्ही शोधत असलेले पृष्ठ उपलब्ध नाही किंवा बदलले गेले आहे. तुम्ही नाशिक येथील जाणीव बेघर निवारा केंद्राच्या सेवा पाहू शकता किंवा मुख्य पृष्ठावर परत जाऊ शकता.',
            },
            lang,
          )}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center justify-center bg-[#f1c777] hover:bg-[#e5b65f] text-[#1f1f1f] text-[14px] font-semibold px-6 py-3.5 rounded-[4px] transition-colors"
          >
            {t(UI.nav.home, lang)}
          </Link>
          <Link
            to="/programs"
            className="inline-flex items-center justify-center bg-[#1f1f1f] hover:bg-[#333333] text-white text-[14px] font-semibold px-6 py-3.5 rounded-[4px] transition-colors"
          >
            {t(UI.nav.programs, lang)}
          </Link>
          <Link
            to="/donate-now"
            className="inline-flex items-center justify-center border border-black/15 hover:bg-[#f6f6f6] text-[#1f1f1f] text-[14px] font-semibold px-6 py-3.5 rounded-[4px] transition-colors"
          >
            {t(UI.nav.donateNow, lang)}
          </Link>
        </div>
      </div>
    </section>
  );
}
