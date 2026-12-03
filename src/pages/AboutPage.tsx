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
      en: 'Protect Those Left Without Shelter',
      hi: 'बेसहारा लोगों को तत्काल सुरक्षा देना',
      mr: 'निराधार व्यक्तींना तात्काळ सुरक्षा देणे',
    },
    desc: {
      en: 'Our core motive is simple: when homeless, elderly, or abandoned women are stranded without family or shelter, we provide a safe, respectful roof immediately.',
      hi: 'हमारा मुख्य उद्देश्य स्पष्ट है: जब बेघर, बुजुर्ग या परित्यक्त महिलाओं के पास कोई सहारा न हो, तब उन्हें बिना देरी सुरक्षित और सम्मानजनक आश्रय देना।',
      mr: 'आमचा मुख्य हेतू स्पष्ट आहे: बेघर, ज्येष्ठ किंवा परित्यक्त महिलांकडे कोणताही आधार नसताना त्यांना तात्काळ सुरक्षित व सन्मानजनक निवारा उपलब्ध करून देणे.',
    },
  },
  {
    num: '02',
    title: {
      en: 'Serve Daily Meals & Essential Comfort',
      hi: 'दैनिक भोजन व आवश्यक सुविधाएँ उपलब्ध कराना',
      mr: 'दैनंदिन भोजन व जीवनावश्यक गरजा पूर्ण करणे',
    },
    desc: {
      en: 'Nobody under our roof worries about hunger or weather—residents receive warm home-cooked meals daily, clean clothes, seasonal blankets, and hygiene essentials.',
      hi: 'आश्रय में रहने वाले प्रत्येक व्यक्ति को प्रतिदिन ताज़ा पौष्टिक भोजन, स्वच्छ वस्त्र, मौसम के अनुकूल कंबल और व्यक्तिगत स्वच्छता की सुविधा मिलती है।',
      mr: 'केंद्रातील प्रत्येक रहिवाशाला दररोज ताजे पौष्टिक जेवण, स्वच्छ कपडे, ऋतूनुसार चादरी आणि वैयक्तिक स्वच्छतेची पूर्ण काळजी मिळते.',
    },
  },
  {
    num: '03',
    title: {
      en: 'Restore Health Through Medical Care',
      hi: 'चिकित्सा देखभाल से स्वास्थ्य लौटाना',
      mr: 'वैद्यकीय सेवेतून आरोग्य पूर्ववत करणे',
    },
    desc: {
      en: 'We prioritize physical and emotional recovery by arranging doctor checkups, prescribed medicines, hospital referrals, and calm rest for every resident.',
      hi: 'हम नियमित स्वास्थ्य जाँच, आवश्यक दवाओं, अस्पताल उपचार समन्वय और विश्राम के माध्यम से शारीरिक व मानसिक स्वास्थ्य सुधार को प्राथमिकता देते हैं।',
      mr: 'नियमित वैद्यकीय तपासणी, आवश्यक औषधे, रुग्णालयीन उपचार समन्वय आणि शांत विश्रांतीद्वारे शारीरिक व मानसिक आरोग्य सुधारण्याला आम्ही प्राधान्य देतो.',
    },
  },
  {
    num: '04',
    title: {
      en: 'Guide Toward Family or Self-Reliance',
      hi: 'परिवार पुनर्मिलन या आत्मनिर्भरता की राह',
      mr: 'कौटुंबिक पुनर्मिलन किंवा स्वावलंबनाची दिशा',
    },
    desc: {
      en: 'Our long-term agenda is dignified stability: offering emotional support, everyday life skills, and—where safe and welcomed—careful help to reconnect with families.',
      hi: 'हमारा दीर्घकालिक लक्ष्य स्थायी सम्मान है: भावनात्मक संबल, उपयोगी कौशल मार्गदर्शन तथा सुरक्षित व सहमतिपूर्ण स्थिति में परिवार से पुनर्मिलन का प्रयास।',
      mr: 'आमचा दीर्घकालीन अजेंडा म्हणजे सन्मानजनक स्थैर्य: भावनिक आधार, जीवनकौशल्यांचे मार्गदर्शन आणि सुरक्षित व संमतीपूर्ण परिस्थितीत कुटुंबीयांशी पुनर्मिलनाचे प्रयत्न.',
    },
  },
];

const PHASES: { num: string; title: LocalizedText; desc: LocalizedText }[] = [
  {
    num: '1',
    title: { en: 'Welcome & Immediate Relief', hi: 'संवेदनशील स्वागत और तात्कालिक राहत', mr: 'आपुलकीचे स्वागत व तात्काळ आधार' },
    desc: {
      en: 'Bringing vulnerable individuals off unsafe streets into a peaceful shelter with safe rest, clean drinking water, a warm meal, and fresh clothing.',
      hi: 'सड़कों पर असुरक्षित व्यक्तियों को शांत आश्रय में लाकर सुरक्षित विश्राम, स्वच्छ पानी, ताज़ा भोजन और स्वच्छ वस्त्र प्रदान करना।',
      mr: 'रस्त्यावरील असुरक्षित व्यक्तींना शांत निवाऱ्यात आणून सुरक्षित विश्रांती, स्वच्छ पाणी, गरम जेवण आणि स्वच्छ कपडे देणे.',
    },
  },
  {
    num: '2',
    title: { en: 'Medical Recovery & Emotional Support', hi: 'स्वास्थ्य उपचार और भावनात्मक संबल', mr: 'आरोग्य उपचार व भावनिक आधार' },
    desc: {
      en: 'Arranging timely health examinations, steady nutrition, and patient listening so residents overcome fear and regain physical and mental strength.',
      hi: 'समय पर स्वास्थ्य जाँच, नियमित पोषण और धैर्यपूर्ण संवाद द्वारा निवासियों का भय दूर कर उनका शारीरिक व मानसिक स्वास्थ्य सुदृढ़ करना।',
      mr: 'वेळेवर वैद्यकीय तपासणी, नियमित पोषण आणि संयमी संवादाद्वारे रहिवाशांची भीती दूर करून त्यांचे शारीरिक व मानसिक बळ वाढवणे.',
    },
  },
  {
    num: '3',
    title: { en: 'Rebuilding Life With Dignity', hi: 'सम्मान के साथ नए जीवन की शुरुआत', mr: 'सन्मानाने नव्या आयुष्याची उभारणी' },
    desc: {
      en: 'Supporting practical independence, welfare awareness, or safe family reconnection—always respecting each person’s wishes, comfort, and safety.',
      hi: 'व्यावहारिक आत्मनिर्भरता, कल्याणकारी योजनाओं की जानकारी या सुरक्षित परिवार पुनर्मिलन में सहयोग—हमेशा व्यक्ति की सुरक्षा व इच्छा को प्राथमिकता देते हुए।',
      mr: 'व्यावहारिक स्वावलंबन, शासकीय योजनांची माहिती किंवा सुरक्षित कौटुंबिक पुनर्मिलनासाठी मदत—प्रत्येक व्यक्तीची सुरक्षितता व इच्छा सर्वोच्च मानून.',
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
        subtitle={
          lang === 'hi'
            ? 'हम क्यों कार्य करते हैं, हमारा उद्देश्य क्या है और हम किस प्रकार बेघर महिलाओं व असहाय लोगों को सुरक्षित जीवन देते हैं—यह सब जानें।'
            : lang === 'mr'
              ? 'आम्ही का कार्य करतो, आमचा उद्देश काय आहे आणि बेघर महिला व निराधार व्यक्तींना सन्मानाचे जीवन कसे देतो ते जाणून घ्या.'
              : 'Discover our motive, our purpose, and our daily agenda to give homeless and abandoned individuals—especially women—safety, care, and a dignified future.'
        }
        image={MEDIA_LIBRARY.heroShelter.src}
        imageAlt={t(MEDIA_LIBRARY.heroShelter.alt, lang)}
      />

      {/* Mission & Vision Split */}
      <section className="py-[88px] lg:py-[124px]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            <div className="p-8 sm:p-10 rounded-[10px] bg-[#fbf1dc] border border-[#f1c777]/45">
              <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#c85a38]">
                {lang === 'hi' ? 'हमारा उद्देश्य' : lang === 'mr' ? 'आमचे ध्येय' : 'OUR PURPOSE & MISSION'}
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
                {lang === 'hi' ? 'हमारी दृष्टि' : lang === 'mr' ? 'आमची दृष्टी' : 'OUR LONG-TERM VISION'}
              </p>
              <h2 className="mt-3 text-[26px] sm:text-[30px] font-bold leading-[1.2] text-[#1f1f1f]">
                {lang === 'hi'
                  ? 'सभी के लिए सुरक्षित और सम्मानजनक समाज'
                  : lang === 'mr'
                    ? 'सर्वांसाठी सुरक्षित आणि सन्मानजनक समाज'
                    : 'A safe and dignified society for all'}
              </h2>
              <p className="mt-4 text-[16px] leading-[1.75] text-[#3a3a3a]">{t(visionText, lang)}</p>
            </div>
          </div>

          {/* Operating Organization & Motive Explanation */}
          <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#c85a38]">
                {lang === 'hi' ? 'हमारा संकल्प एवं संचालक संस्था' : lang === 'mr' ? 'आमचा हेतू व संचालक संस्था' : 'OUR MOTIVE & OPERATING TRUST'}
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

          {/* Our 4-Point Agenda Heading */}
          <div className="mt-16 max-w-[740px]">
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#c85a38]">
              {lang === 'hi' ? 'हमारी 4-सूत्री कार्ययोजना' : lang === 'mr' ? 'आमचा ४-कलमी अजेंडा' : 'OUR 4-POINT AGENDA'}
            </p>
            <h2 className="mt-2.5 text-[28px] sm:text-[34px] font-bold leading-[1.15] text-[#1f1f1f]">
              {lang === 'hi'
                ? 'तात्कालिक मदद से स्थायी सम्मान तक हमारी प्राथमिकताएँ'
                : lang === 'mr'
                  ? 'तात्काळ मदतीपासून कायमस्वरूपी सन्मानापर्यंत आमची कार्यदिशा'
                  : 'Clear priorities turning urgent care into lasting stability'}
            </h2>
          </div>

          {/* Four Care Pillars */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
                  ? 'तात्कालिक सुरक्षा से सम्मानजनक स्थिरता तक।'
                  : lang === 'mr'
                    ? 'तात्काळ सुरक्षिततेपासून सन्मानजनक स्थैर्यापर्यंत.'
                    : 'From immediate safety to dignified stability.'}
              </h2>
              <div className="mt-8 rounded-[8px] overflow-hidden aspect-[4/3] bg-[#2a2a2a]">
                <img
                  src={MEDIA_LIBRARY.elderlyOutreach.src}
                  alt={t(MEDIA_LIBRARY.elderlyOutreach.alt, lang)}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover ${
                    MEDIA_LIBRARY.elderlyOutreach.objectPosition || 'object-top'
                  }`}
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
              {t(UI.brand.fullName, lang)}
            </p>
            <h2 className="mt-3 text-[30px] sm:text-[40px] font-bold leading-[1.1]">
              {t(UI.home.donationHeading, lang)}
            </h2>
            <p className="mt-3 text-[15px] text-white/80">{t(UI.brand.operatedByLabel, lang)}</p>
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
