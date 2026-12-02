import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { Link, useRouter } from '../context/RouterContext';
import { useSiteConfig } from '../context/SiteConfigContext';
import { MEDIA_LIBRARY } from '../data/mediaLibrary';
import { FAQ_ITEMS, VERIFIED_ORG } from '../data/siteData';
import { t } from '../i18n/types';
import { UI } from '../i18n/uiStrings';
import { PageHero } from '../components/PageHero';

export function StoriesPage() {
  const { lang } = useRouter();
  const { config } = useSiteConfig();
  const stories = config.consentedStories;

  return (
    <div className="bg-white text-[#1f1f1f]">
      <PageHero
        kicker={t(UI.home.storiesKicker, lang)}
        title={t(UI.home.storiesHeading, lang)}
        subtitle={t(UI.home.storiesIntro, lang)}
        image={MEDIA_LIBRARY.womenRehab.src}
        imageAlt={t(MEDIA_LIBRARY.womenRehab.alt, lang)}
        imagePosition="object-top"
      />

      <section className="py-[88px] lg:py-[128px]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          {stories.length === 0 ? (
            <div className="max-w-[820px] mx-auto p-8 sm:p-12 rounded-[10px] border border-black/10 bg-[#faf9f6] text-center">
              <div className="w-12 h-12 rounded-full bg-[#fbf1dc] text-[#c85a38] inline-flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h2 className="mt-5 text-[28px] sm:text-[32px] font-bold text-[#1f1f1f]">
                {lang === 'hi'
                  ? 'सहमति-आधारित सफलता की कहानियाँ (CMS तैयार)'
                  : lang === 'mr'
                    ? 'संमतीवर आधारित यशोगाथा (CMS सज्ज)'
                    : 'Consent-Verified Success Stories (CMS Ready)'}
              </h2>
              <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.75] text-[#555555]">
                {lang === 'hi'
                  ? 'बेघर और असहाय व्यक्तियों की गरिमा तथा गोपनीयता की रक्षा के लिए हम कोई भी काल्पनिक कहानी या नाम प्रकाशित नहीं करते। जब संबंधित व्यक्ति से स्पष्ट अनुमति और सत्यापन प्राप्त हो जाता है, तब संस्था के प्रशासक द्वारा यहाँ वास्तविक कहानियाँ जोड़ी जाती हैं।'
                  : lang === 'mr'
                    ? 'बेघर व निराधार व्यक्तींची प्रतिष्ठा आणि गोपनीयता जपण्यासाठी आम्ही कोणतीही काल्पनिक कथा किंवा नाव प्रसिद्ध करत नाही. संबंधित व्यक्तीची स्पष्ट संमती व पडताळणी मिळाल्यानंतर संस्थेच्या प्रशासनाकडून येथे खऱ्या कथा प्रकाशित केल्या जातात.'
                    : 'To protect the safety and dignity of vulnerable residents, we do not publish invented beneficiary stories or unconsented identities. Authorized staff can add consent-verified stories directly from the Admin Portal once permission is documented.'}
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <a
                  href={VERIFIED_ORG.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-7 py-3.5 rounded-[4px] bg-[#1f1f1f] hover:bg-[#333333] text-white text-[14px] font-medium transition-colors"
                >
                  {VERIFIED_ORG.instagramHandle}
                </a>
                <Link
                  to="/donate-now"
                  className="px-7 py-3.5 rounded-[4px] bg-[#c85a38] hover:bg-[#b04b2c] text-white text-[14px] font-semibold transition-colors"
                >
                  {t(UI.nav.donateNow, lang)}
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {stories.map((story) => {
                const title = lang === 'hi' ? story.titleHi : lang === 'mr' ? story.titleMr : story.titleEn;
                const summary =
                  lang === 'hi' ? story.summaryHi : lang === 'mr' ? story.summaryMr : story.summaryEn;
                return (
                  <Link
                    key={story.id}
                    to={`/stories/${story.slug}`}
                    className="group rounded-[10px] border border-black/10 bg-[#fbf1dc] hover:bg-[#1f1f1f] hover:text-white p-7 flex flex-col justify-between min-h-[340px] transition-colors duration-200"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[12px] font-medium opacity-75">{story.publishedDate}</span>
                      <span className="w-9 h-9 rounded-full bg-white text-[#1f1f1f] inline-flex items-center justify-center">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                    <div className="mt-8">
                      <h3 className="text-[23px] font-semibold leading-[1.25]">{title}</h3>
                      <p className="mt-3 text-[15px] leading-[1.6] opacity-80">{summary}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}

          {/* Quick FAQ Preview */}
          <div className="mt-24 pt-16 border-t border-black/10 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#c85a38]">
                {t(UI.nav.faqs, lang)}
              </p>
              <h3 className="mt-3 text-[30px] font-bold leading-[1.15]">
                {lang === 'hi'
                  ? 'अक्सर पूछे जाने वाले प्रश्न'
                  : lang === 'mr'
                    ? 'नेहमी विचारले जाणारे प्रश्न'
                    : 'Frequently asked questions'}
              </h3>
              <Link
                to="/faq"
                className="mt-6 inline-flex items-center justify-center px-6 py-3 rounded-[4px] bg-[#1f1f1f] hover:bg-[#333333] text-white text-[14px] font-medium transition-colors"
              >
                {t(UI.nav.faqs, lang)}
              </Link>
            </div>
            <div className="lg:col-span-7 lg:col-start-6 divide-y divide-black/10">
              {FAQ_ITEMS.slice(0, 3).map((faq) => (
                <div key={faq.id} className="py-5 first:pt-0">
                  <h4 className="text-[18px] font-semibold text-[#1f1f1f]">{t(faq.question, lang)}</h4>
                  <p className="mt-2 text-[15px] leading-[1.65] text-[#555555]">{t(faq.answer, lang)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
