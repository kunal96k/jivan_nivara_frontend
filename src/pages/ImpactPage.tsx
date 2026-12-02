import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { Link, useRouter } from '../context/RouterContext';
import { useSiteConfig } from '../context/SiteConfigContext';
import { MEDIA_LIBRARY } from '../data/mediaLibrary';
import { IMPACT_METRIC_DEFINITIONS, VERIFIED_ORG } from '../data/siteData';
import { t } from '../i18n/types';
import { UI } from '../i18n/uiStrings';
import { PageHero } from '../components/PageHero';

export function ImpactPage() {
  const { lang } = useRouter();
  const { config } = useSiteConfig();

  const metrics = IMPACT_METRIC_DEFINITIONS.map((def) => ({
    ...def,
    verifiedValue: config.impactMetrics[def.key],
  }));
  const hasAnyPublished = metrics.some((m) => Boolean(m.verifiedValue));

  return (
    <div className="bg-white text-[#1f1f1f]">
      <PageHero
        kicker={lang === 'hi' ? 'पारदर्शिता एवं प्रभाव' : lang === 'mr' ? 'पारदर्शकता व प्रभाव' : 'OUR IMPACT & ACCOUNTABILITY'}
        title={lang === 'hi' ? 'हमारा प्रभाव' : lang === 'mr' ? 'आमचा प्रभाव' : 'Our Impact'}
        subtitle={
          lang === 'hi'
            ? 'हम कभी भी काल्पनिक आँकड़े नहीं दर्शाते। संस्था के सत्यापित अभिलेख उपलब्ध होने पर यहाँ पारदर्शी रूप से प्रकाशित किए जाते हैं।'
            : lang === 'mr'
              ? 'आम्ही कधीही काल्पनिक आकडेवारी दाखवत नाही. संस्थेच्या पडताळणी केलेल्या नोंदी उपलब्ध झाल्यावर येथे पारदर्शकपणे प्रसिद्ध केल्या जातात.'
              : 'We never fabricate statistics. Official records for Janiv Beghar Nivara Kendra in Nashik are published here only when verified by the organization.'
        }
        image={MEDIA_LIBRARY.medicalCare.src}
        imageAlt={t(MEDIA_LIBRARY.medicalCare.alt, lang)}
        imagePosition="object-top"
      />

      <section className="py-[88px] lg:py-[128px]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="max-w-[740px]">
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#c85a38]">
              {lang === 'hi' ? 'मुख्य सेवा संकेतक' : lang === 'mr' ? 'मुख्य सेवा निर्देशक' : 'KEY IMPACT AREAS'}
            </p>
            <h2 className="mt-3 text-[32px] sm:text-[42px] font-bold leading-[1.1] tracking-[-0.02em]">
              {lang === 'hi'
                ? 'ईमानदार रिपोर्टिंग। शून्य काल्पनिक आँकड़े।'
                : lang === 'mr'
                  ? 'प्रामाणिक नोंदी. शून्य काल्पनिक आकडे.'
                  : 'Honest reporting. Zero invented numbers.'}
            </h2>
            <p className="mt-4 text-[16px] leading-[1.7] text-[#555555]">
              {hasAnyPublished
                ? config.impactMetrics.lastUpdatedNote ||
                  (lang === 'hi'
                    ? 'नीचे दिए गए आँकड़े संस्था के एडमिन द्वारा सत्यापित अभिलेखों से अद्यतन किए गए हैं।'
                    : lang === 'mr'
                      ? 'खालील आकडेवारी संस्थेच्या प्रशासनाने पडताळणी केलेल्या नोंदींमधून अद्यतनित केली आहे.'
                      : 'The figures below reflect records published through the organization’s verification portal.')
                : lang === 'hi'
                  ? 'आधिकारिक संख्यात्मक अभिलेख तैयार होने पर यहाँ प्रदर्शित किए जाएँगे। तब तक हम नीचे वे पाँच प्रमुख क्षेत्र दर्शा रहे हैं जहाँ हमारा केंद्र प्रतिदिन सेवा करता है।'
                  : lang === 'mr'
                    ? 'अधिकृत संख्यात्मक नोंदी संस्थेकडून अद्यतनित केल्यावर येथे दिसतील. तोपर्यंत खालील पाच प्रमुख सेवा क्षेत्रे दर्शविली आहेत ज्यामध्ये आमचे केंद्र कार्यरत आहे.'
                    : 'Official numerical totals will appear once entered and verified by the organization. Until records are published, unavailable figures remain hidden and we highlight the five core areas of care below.'}
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {metrics.map((item, idx) => (
              <div
                key={item.key}
                className="relative min-h-[210px] p-7 rounded-[8px] border border-black/10 bg-white flex flex-col justify-between overflow-hidden"
              >
                <div
                  className="absolute inset-y-0 left-0 w-[38%] bg-[#e0f0ef]/70 pointer-events-none"
                  aria-hidden="true"
                />
                <div className="relative z-10">
                  {item.verifiedValue ? (
                    <div className="text-[44px] font-bold text-[#1f1f1f] leading-none tabular-nums">
                      {item.verifiedValue}
                    </div>
                  ) : (
                    <span className="inline-block text-[12px] font-semibold uppercase tracking-[0.07em] text-[#0f6d66]">
                      {lang === 'hi'
                        ? `क्षेत्र 0${idx + 1}`
                        : lang === 'mr'
                          ? `क्षेत्र ०${idx + 1}`
                          : `PILLAR 0${idx + 1}`}
                    </span>
                  )}
                  <h3 className="mt-3 text-[20px] font-semibold text-[#1f1f1f]">
                    {t(item.label, lang)}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[#555555]">
                    {t(item.description, lang)}
                  </p>
                </div>
                <div className="relative z-10 mt-6 h-[2px] w-full bg-black/[0.08]">
                  <div className="h-full bg-[#0f6d66] w-[55%]" />
                </div>
              </div>
            ))}
          </div>

          {/* Transparency & Verification Standards */}
          <div className="mt-16 p-8 sm:p-10 rounded-[10px] bg-[#fbf1dc] border border-[#f1c777]/50 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#c85a38]">
                <ShieldCheck className="w-4 h-4" />
                <span>
                  {lang === 'hi'
                    ? 'दान एवं अभिलेख पारदर्शिता'
                    : lang === 'mr'
                      ? 'देणगी व नोंद पारदर्शकता'
                      : 'DONATION & RECORD ACCOUNTABILITY'}
                </span>
              </div>
              <h3 className="mt-2.5 text-[24px] sm:text-[28px] font-bold text-[#1f1f1f]">
                {lang === 'hi'
                  ? 'प्रत्येक यूपीआई दान का मैनुअल सत्यापन'
                  : lang === 'mr'
                    ? 'प्रत्येक यूपीआय देणगीची काटेकोर पडताळणी'
                    : 'Every UPI donation is manually reconciled before a receipt is issued'}
              </h3>
              <ul className="mt-4 space-y-2.5 text-[15px] text-[#3a3a3a]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0f6d66] shrink-0 mt-1" />
                  <span>
                    {lang === 'hi'
                      ? 'आधिकारिक रसीद केवल बैंक/यूपीआई रिकॉर्ड से भुगतान सत्यापित होने के बाद जारी की जाती है।'
                      : lang === 'mr'
                        ? 'अधिकृत पावती केवळ बँक/यूपीआय नोंदींशी पेमेंट पडताळणी झाल्यानंतरच दिली जाते.'
                        : 'Official receipts are generated strictly after bank/UPI reconciliation.'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0f6d66] shrink-0 mt-1" />
                  <span>
                    {lang === 'hi'
                      ? 'बिना पुष्टि किए कोई कर छूट (80G) दावा या असत्यापित पंजीकरण संख्या नहीं दिखाई जाती।'
                      : lang === 'mr'
                        ? 'पुष्टीशिवाय कोणताही कर सवलत (80G) दावा किंवा अपडताळित नोंदणी क्रमांक दाखवला जात नाही.'
                        : 'No unverified tax exemption (80G) claims or invented registration numbers are shown.'}
                  </span>
                </li>
              </ul>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              <Link
                to="/donate-now"
                className="px-7 py-3.5 rounded-[4px] bg-[#c85a38] hover:bg-[#b04b2c] text-white text-[14px] font-semibold text-center transition-colors"
              >
                {t(UI.nav.donateNow, lang)}
              </Link>
              <a
                href={VERIFIED_ORG.phoneTelHref}
                className="px-7 py-3.5 rounded-[4px] bg-[#1f1f1f] hover:bg-[#333333] text-white text-[14px] font-medium text-center transition-colors"
              >
                {VERIFIED_ORG.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
