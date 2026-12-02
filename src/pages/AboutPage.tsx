import { Link, useRouter } from '../context/RouterContext';
import { MEDIA_LIBRARY } from '../data/mediaLibrary';
import { VERIFIED_ORG } from '../data/siteData';
import { t, type LocalizedText } from '../i18n/types';
import { UI } from '../i18n/uiStrings';
import { PageHero } from '../components/PageHero';

const CARE_PILLARS: { num: string; title: LocalizedText; desc: LocalizedText }[] = [
  {
    num: '01',
    title: {
      en: 'Safe Shelter & Accommodation',
      hi: 'सुरक्षित आश्रय एवं आवास',
      mr: 'सुरक्षित निवारा व निवास',
    },
    desc: {
      en: 'Offering a protected, respectful residential space for homeless, destitute, and abandoned individuals—with special focus on vulnerable women.',
      hi: 'बेघर, निराश्रित और परित्यक्त व्यक्तियों—विशेषकर असहाय महिलाओं—के लिए सुरक्षित और सम्मानजनक आवासीय स्थान प्रदान करना।',
      mr: 'बेघर, निराधार आणि परित्यक्त व्यक्तींसाठी—विशेषतः असुरक्षित महिलांसाठी—सुरक्षित व सन्मानजनक निवासस्थान उपलब्ध करून देणे.',
    },
  },
  {
    num: '02',
    title: {
      en: 'Nutritious Meals & Clothing',
      hi: 'पौष्टिक भोजन एवं स्वच्छ वस्त्र',
      mr: 'पौष्टिक भोजन व स्वच्छ वस्त्रे',
    },
    desc: {
      en: 'Serving free freshly prepared daily meals along with clean garments, seasonal bedding, and personal essentials.',
      hi: 'प्रतिदिन निःशुल्क ताज़ा भोजन के साथ स्वच्छ वस्त्र, मौसम के अनुकूल कंबल और आवश्यक दैनिक सामग्री उपलब्ध कराना।',
      mr: 'दररोज मोफत ताजे जेवण, स्वच्छ कपडे, ऋतूनुसार अंथरूण-पांघरूण आणि दैनंदिन जीवनावश्यक वस्तू देणे.',
    },
  },
  {
    num: '03',
    title: {
      en: 'Medical Treatment Assistance',
      hi: 'चिकित्सा उपचार सहायता',
      mr: 'वैद्यकीय उपचार मदत',
    },
    desc: {
      en: 'Coordinating medical examinations, medicines, and hospital referrals in Nashik so health needs are cared for promptly.',
      hi: 'नाशिक में स्वास्थ्य जाँच, आवश्यक दवाओं और अस्पताल उपचार के लिए समय पर चिकित्सा समन्वय सहायता।',
      mr: 'नाशिकमध्ये वैद्यकीय तपासणी, औषधे आणि रुग्णालयातील उपचारांसाठी वेळेवर समन्वय व मदत.',
    },
  },
  {
    num: '04',
    title: {
      en: 'Rehabilitation & Family Reconnection',
      hi: 'पुनर्वास एवं परिवार पुनर्मिलन',
      mr: 'पुनर्वसन व कौटुंबिक पुनर्मिलन',
    },
    desc: {
      en: 'Providing emotional care, support toward independent living, and safe, consented family identification where appropriate.',
      hi: 'भावनात्मक संबल, आत्मनिर्भर जीवन हेतु सहयोग और उचित व सहमतिपूर्ण स्थिति में सुरक्षित परिवार पुनर्मिलन में सहायता।',
      mr: 'भावनिक आधार, स्वावलंबी जीवनासाठी मार्गदर्शन आणि योग्य व संमतीपूर्ण परिस्थितीत सुरक्षित कुटुंब पुनर्मिलन मदत.',
    },
  },
];

const PHASES: { num: string; title: LocalizedText; desc: LocalizedText }[] = [
  {
    num: '1',
    title: { en: 'Immediate Protection', hi: 'तत्काल सुरक्षा', mr: 'तात्काळ सुरक्षितता' },
    desc: {
      en: 'Welcoming vulnerable individuals off the street into a calm shelter with safe rest, water, food, and clean clothes.',
      hi: 'सड़कों पर असहाय व्यक्तियों को शांत आश्रय में लाकर सुरक्षित विश्राम, पानी, भोजन और स्वच्छ वस्त्र उपलब्ध कराना।',
      mr: 'रस्त्यावरील निराधार व्यक्तींना सुरक्षित निवाऱ्यात आणून विश्रांती, पाणी, जेवण आणि स्वच्छ कपडे देणे.',
    },
  },
  {
    num: '2',
    title: { en: 'Health & Emotional Care', hi: 'स्वास्थ्य एवं भावनात्मक देखभाल', mr: 'आरोग्य व भावनिक काळजी' },
    desc: {
      en: 'Arranging medical examinations, steady nutrition, and respectful daily routines that help restore trust and strength.',
      hi: 'स्वास्थ्य जाँच, नियमित पोषण और सम्मानजनक दिनचर्या के माध्यम से विश्वास और स्वास्थ्य को पुनः सुदृढ़ करना।',
      mr: 'वैद्यकीय तपासणी, नियमित पोषण आणि सन्मानजनक दिनचर्येद्वारे विश्वास व आरोग्य बळकट करणे.',
    },
  },
  {
    num: '3',
    title: { en: 'Dignified Next Steps', hi: 'सम्मानजनक नई शुरुआत', mr: 'सन्मानजनक नवी सुरुवात' },
    desc: {
      en: 'Supporting rehabilitation, self-reliance, or safe, verified family reunification with complete respect for consent.',
      hi: 'पुनर्वास, आत्मनिर्भरता या पूर्ण सहमति और सुरक्षा के साथ परिवार से पुनर्मिलन की दिशा में मार्गदर्शन।',
      mr: 'पुनर्वसन, स्वावलंबन किंवा पूर्ण संमती व सुरक्षिततेसह कुटुंबीयांशी पुनर्मिलनासाठी मदत.',
    },
  },
];

export function AboutPage() {
  const { lang } = useRouter();

  const missionText: LocalizedText = {
    en: 'To provide safety, shelter, essential care and rehabilitation support to homeless, abandoned and vulnerable individuals, especially women, and help them move towards a dignified and independent life.',
    hi: 'बेघर, परित्यक्त और असहाय व्यक्तियों—विशेष रूप से महिलाओं—को सुरक्षा, आश्रय, आवश्यक देखभाल और पुनर्वास सहायता प्रदान करना तथा उन्हें सम्मानजनक और आत्मनिर्भर जीवन की ओर आगे बढ़ने में सहयोग देना।',
    mr: 'बेघर, परित्यक्त आणि असुरक्षित व्यक्तींना—विशेषतः महिलांना—सुरक्षितता, निवारा, आवश्यक काळजी आणि पुनर्वसनाचा आधार देणे व त्यांना सन्मानजनक आणि स्वावलंबी जीवनाकडे वाटचाल करण्यास मदत करणे.',
  };

  const visionText: LocalizedText = {
    en: 'A society where every individual has access to safety, care, dignity and the opportunity to live independently.',
    hi: 'एक ऐसा समाज जहाँ प्रत्येक व्यक्ति को सुरक्षा, देखभाल, सम्मान और आत्मनिर्भर जीवन जीने का अवसर प्राप्त हो।',
    mr: 'असा समाज जिथे प्रत्येक व्यक्तीला सुरक्षितता, काळजी, सन्मान आणि स्वावलंबी जीवन जगण्याची संधी मिळेल.',
  };

  return (
    <div className="bg-white text-[#1f1f1f]">
      <PageHero
        kicker={t(UI.home.ourStoryKicker, lang)}
        title={
          lang === 'hi'
            ? 'जाणीव बेघर निवारा केंद्र के बारे में'
            : lang === 'mr'
              ? 'जाणीव बेघर निवारा केंद्राबद्दल'
              : 'About Janiv Beghar Nivara Kendra'
        }
        subtitle={t(UI.brand.operatedByLabel, lang) + ' · ' + VERIFIED_ORG.fullAddress}
        image={MEDIA_LIBRARY.heroShelter.src}
        imageAlt={t(MEDIA_LIBRARY.heroShelter.alt, lang)}
      />

      {/* Mission & Vision Split */}
      <section className="py-[88px] lg:py-[124px]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            <div className="p-8 sm:p-10 rounded-[10px] bg-[#fbf1dc] border border-[#f1c777]/45">
              <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#c85a38]">
                {lang === 'hi' ? 'हमारा उद्देश्य (MISSION)' : lang === 'mr' ? 'आमचे ध्येय (MISSION)' : 'OUR MISSION'}
              </p>
              <h2 className="mt-3 text-[26px] sm:text-[30px] font-bold leading-[1.2] text-[#1f1f1f]">
                {lang === 'hi'
                  ? 'सुरक्षा, देखभाल और सम्मानजनक पुनर्वास'
                  : lang === 'mr'
                    ? 'सुरक्षितता, काळजी आणि सन्मानजनक पुनर्वसन'
                    : 'Safety, care and rehabilitation with dignity'}
              </h2>
              <p className="mt-4 text-[16px] leading-[1.75] text-[#3a3a3a]">{t(missionText, lang)}</p>
            </div>

            <div className="p-8 sm:p-10 rounded-[10px] bg-[#e0f0ef]/75 border border-[#0f6d66]/20">
              <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#0f6d66]">
                {lang === 'hi' ? 'हमारी दृष्टि (VISION)' : lang === 'mr' ? 'आमची दृष्टी (VISION)' : 'OUR VISION'}
              </p>
              <h2 className="mt-3 text-[26px] sm:text-[30px] font-bold leading-[1.2] text-[#1f1f1f]">
                {lang === 'hi'
                  ? 'हर व्यक्ति के लिए सुरक्षित और आत्मनिर्भर जीवन'
                  : lang === 'mr'
                    ? 'प्रत्येकासाठी सुरक्षित व स्वावलंबी समाज'
                    : 'A safe and dignified society for all'}
              </h2>
              <p className="mt-4 text-[16px] leading-[1.75] text-[#3a3a3a]">{t(visionText, lang)}</p>
            </div>
          </div>

          {/* Operating Organization & Core Services Explanation */}
          <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#c85a38]">
                {lang === 'hi' ? 'संचालक संस्था' : lang === 'mr' ? 'संचालक संस्था' : 'OPERATING ORGANIZATION'}
              </p>
              <h2 className="mt-3 text-[30px] sm:text-[38px] font-bold leading-[1.12] tracking-[-0.02em]">
                {VERIFIED_ORG.operatingOrgDevanagari}
              </h2>
              <p className="mt-2 text-[15px] font-medium text-[#555555]">
                {VERIFIED_ORG.operatingOrgEnglish}
              </p>
            </div>
            <div className="lg:col-span-6 lg:col-start-7 space-y-4 text-[16px] leading-[1.75] text-[#4a4a4a]">
              <p>{t(UI.home.ourStoryP1, lang)}</p>
              <p>{t(UI.home.ourStoryP2, lang)}</p>
            </div>
          </div>

          {/* Four Care Pillars */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CARE_PILLARS.map((item) => (
              <div
                key={item.num}
                className="p-7 rounded-[8px] border border-black/10 bg-[#faf9f6] flex flex-col justify-between"
              >
                <span className="text-[13px] font-semibold text-[#c85a38] tabular-nums">
                  {item.num}
                </span>
                <div className="mt-8">
                  <h3 className="text-[19px] font-semibold text-[#1f1f1f]">{t(item.title, lang)}</h3>
                  <p className="mt-3 text-[14px] leading-[1.65] text-[#555555]">{t(item.desc, lang)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dark Visual Commitment Section */}
      <section className="surface-diagonal-dark py-[96px] lg:py-[132px] text-white">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#f1c777]">
                {lang === 'hi' ? 'तीन चरणों में सहयोग' : lang === 'mr' ? 'तीन टप्प्यांत आधार' : 'HOW WE SUPPORT'}
              </p>
              <h2 className="mt-3 text-[32px] sm:text-[42px] font-bold leading-[1.08] tracking-[-0.025em]">
                {lang === 'hi'
                  ? 'आश्रय से आत्मसम्मान तक का सफर'
                  : lang === 'mr'
                    ? 'निवाऱ्यापासून स्वावलंबनापर्यंतचा प्रवास'
                    : 'From immediate safety to dignified stability.'}
              </h2>
              <div className="mt-8 rounded-[8px] overflow-hidden aspect-[4/3] bg-[#2a2a2a]">
                <img
                  src={MEDIA_LIBRARY.medicalCare.src}
                  alt={t(MEDIA_LIBRARY.medicalCare.alt, lang)}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7 space-y-5">
              {PHASES.map((phase) => (
                <div
                  key={phase.num}
                  className="p-7 rounded-[8px] bg-white/[0.05] border border-white/10"
                >
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#f1c777] text-[#1f1f1f] text-[13px] font-bold">
                    {phase.num}
                  </span>
                  <h3 className="mt-4 text-[21px] font-semibold text-white">
                    {t(phase.title, lang)}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.65] text-white/75">
                    {t(phase.desc, lang)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="surface-diagonal-ocean py-[84px] lg:py-[112px] text-white">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-[680px]">
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#f1c777]">
              {VERIFIED_ORG.marathiName}
            </p>
            <h2 className="mt-3 text-[30px] sm:text-[40px] font-bold leading-[1.1]">
              {t(UI.home.donationHeading, lang)}
            </h2>
            <p className="mt-3 text-[15px] text-white/80">{VERIFIED_ORG.fullAddress}</p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/donate-now"
              className="px-7 py-3.5 rounded-[4px] bg-[#c85a38] hover:bg-[#b04b2c] text-white text-[14px] font-semibold transition-colors"
            >
              {t(UI.nav.donateNow, lang)}
            </Link>
            <Link
              to="/get-involved"
              className="px-7 py-3.5 rounded-[4px] border border-white/45 hover:bg-white hover:text-[#00344e] text-white text-[14px] font-medium transition-colors"
            >
              {t(UI.nav.becomeVolunteer, lang)}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
