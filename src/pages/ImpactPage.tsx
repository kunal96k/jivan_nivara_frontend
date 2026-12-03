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
        kicker={lang === 'hi' ? 'हमारा प्रभाव एवं प्रतिबद्धता' : lang === 'mr' ? 'आमचा प्रभाव व बांधिलकी' : 'OUR IMPACT & AGENDA'}
        title={
          lang === 'hi'
            ? 'सच्ची सेवा। स्पष्ट उद्देश्य। स्थायी बदलाव।'
            : lang === 'mr'
              ? 'खरी सेवा. स्पष्ट उद्देश. सकारात्मक बदल.'
              : 'Real Care. Clear Purpose. Lasting Change.'
        }
        subtitle={
          lang === 'hi'
            ? 'जानिए जाणीव बेघर निवारा केंद्र किस प्रकार आपकी करुणा को सुरक्षित आश्रय, दैनिक भोजन, चिकित्सा सहायता और सम्मानजनक पुनर्वास में बदलता है।'
            : lang === 'mr'
              ? 'जाणीव बेघर निवारा केंद्र तुमची मदत सुरक्षित निवारा, दैनंदिन भोजन, वैद्यकीय सेवा आणि सन्मानजनक पुनर्वसनामध्ये कशी रूपांतरित करते ते पहा.'
              : 'See how Janiv Beghar Nivara Kendra turns community kindness into safe shelter, warm daily meals, medical relief, and dignified rehabilitation.'
        }
        image={MEDIA_LIBRARY.medicalCare.src}
        imageAlt={t(MEDIA_LIBRARY.medicalCare.alt, lang)}
        imagePosition="object-top"
      />

      <section className="py-[88px] lg:py-[128px]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="max-w-[740px]">
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#c85a38]">
              {lang === 'hi' ? 'कार्यशील सेवा क्षेत्र' : lang === 'mr' ? 'प्रत्यक्ष सेवाकार्य' : 'OUR WORK IN ACTION'}
            </p>
            <h2 className="mt-3 text-[32px] sm:text-[42px] font-bold leading-[1.1] tracking-[-0.02em]">
              {lang === 'hi'
                ? 'पाँच सेवा क्षेत्र जो जीवन को सम्मान से संवारते हैं।'
                : lang === 'mr'
                  ? 'आयुष्य सन्मानाने उभारणारे पाच सेवा स्तंभ.'
                  : 'Five everyday commitments that rebuild lives with dignity.'}
            </h2>
            <p className="mt-4 text-[16px] leading-[1.7] text-[#555555]">
              {hasAnyPublished
                ? config.impactMetrics.lastUpdatedNote ||
                  (lang === 'hi'
                    ? 'नीचे दिए गए विवरण हमारे केंद्र में प्रतिदिन चल रहे सेवा कार्यों और उपलब्धियों को दर्शाते हैं।'
                    : lang === 'mr'
                      ? 'खालील माहिती आमच्या केंद्रात दररोज चालणाऱ्या सेवाकार्याचे चित्र मांडते.'
                      : 'These figures reflect ongoing shelter care and verified community support.')
                : lang === 'hi'
                  ? 'चाहे संकट की रात में किसी महिला को सुरक्षित छत देना हो या स्वास्थ्य व आत्मविश्वास लौटाकर परिवार से मिलाना हो—हमारा दैनिक कार्य इन पाँच प्रमुख स्तंभों पर केंद्रित है।'
                  : lang === 'mr'
                    ? 'संकटातील महिलेला सुरक्षित छत देणे असो किंवा आरोग्य व आत्मविश्वास परत मिळवून देऊन कुटुंबाशी जोडणे असो—आमचे दैनंदिन कार्य या पाच प्रमुख स्तंभांवर आधारित आहे.'
                    : 'Whether giving one vulnerable woman safety on a difficult night or helping a resident recover health and confidence, our daily work focuses on these five pillars.'}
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

          {/* Donor Transparency & Commitment */}
          <div className="mt-16 p-8 sm:p-10 rounded-[10px] bg-[#fbf1dc] border border-[#f1c777]/50 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#c85a38]">
                <ShieldCheck className="w-4 h-4" />
                <span>
                  {lang === 'hi'
                    ? 'समर्थकों के प्रति हमारा विश्वास और वादा'
                    : lang === 'mr'
                      ? 'देणगीदार व रहिवाशांप्रती आमची बांधिलकी'
                      : 'OUR PROMISE TO SUPPORTERS'}
                </span>
              </div>
              <h3 className="mt-2.5 text-[24px] sm:text-[28px] font-bold text-[#1f1f1f]">
                {lang === 'hi'
                  ? 'सरल, पारदर्शी और सीधे सेवा तक पहुँचने वाला सहयोग'
                  : lang === 'mr'
                    ? 'सोपी, पारदर्शक आणि थेट गरजूंपर्यंत पोहोचणारी मदत'
                    : 'Transparent contributions that reach shelter residents directly'}
              </h3>
              <ul className="mt-4 space-y-2.5 text-[15px] text-[#3a3a3a]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0f6d66] shrink-0 mt-1" />
                  <span>
                    {lang === 'hi'
                      ? 'प्रत्येक यूपीआई सहयोग की पुष्टि के बाद आपको अपनी दान संदर्भ संख्या के साथ आधिकारिक रसीद ऑनलाइन प्राप्त होती है।'
                      : lang === 'mr'
                        ? 'प्रत्येक यूपीआय देणगीची पडताळणी झाल्यानंतर तुम्ही संदर्भ क्रमांकाद्वारे अधिकृत पावती ऑनलाईन मिळवू शकता.'
                        : 'Every UPI donation receives a tracking reference so you can check verification status and print your official receipt online.'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0f6d66] shrink-0 mt-1" />
                  <span>
                    {lang === 'hi'
                      ? `दान के उपयोग, आश्रय भेंट, स्वयंसेवा या पंजीकरण से जुड़े किसी भी प्रश्न के लिए आप ${VERIFIED_ORG.phonesDisplayJoined} पर सीधे बात कर सकते हैं।`
                      : lang === 'mr'
                        ? `देणगीचा वापर, केंद्रास भेट, स्वयंसेवा किंवा नोंदणी तपशीलाबाबत माहितीसाठी तुम्ही ${VERIFIED_ORG.phonesDisplayJoined} वर थेट संपर्क साधू शकता.`
                        : `For questions about how support is used, visiting the shelter, or registration documents, call us directly on ${VERIFIED_ORG.phonesDisplayJoined} anytime.`}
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
              {VERIFIED_ORG.phoneContacts.map((phone) => (
                <a
                  key={phone.telHref}
                  href={phone.telHref}
                  className="px-7 py-3.5 rounded-[4px] bg-[#1f1f1f] hover:bg-[#333333] text-white text-[14px] font-medium text-center transition-colors tabular-nums"
                >
                  {phone.display}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
