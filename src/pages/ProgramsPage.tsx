import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link, useRouter } from '../context/RouterContext';
import { MEDIA_LIBRARY } from '../data/mediaLibrary';
import { PROGRAMS } from '../data/siteData';
import { t, type LocalizedText } from '../i18n/types';
import { UI } from '../i18n/uiStrings';
import { filterByCategory } from '../utils/ngoLogic';
import { PageHero } from '../components/PageHero';

const CATEGORIES: { key: string; label: LocalizedText }[] = [
  { key: 'all', label: { en: 'All Services', hi: 'सभी सेवाएँ', mr: 'सर्व सेवा' } },
  { key: 'shelter', label: { en: 'Safe Shelter', hi: 'सुरक्षित आश्रय', mr: 'सुरक्षित निवारा' } },
  { key: 'essentials', label: { en: 'Food & Clothing', hi: 'भोजन एवं वस्त्र', mr: 'अन्न व वस्त्रे' } },
  { key: 'health', label: { en: 'Medical Care', hi: 'चिकित्सा सेवा', mr: 'वैद्यकीय सेवा' } },
  { key: 'rehabilitation', label: { en: 'Rehabilitation', hi: 'पुनर्वास', mr: 'पुनर्वसन' } },
];

export function ProgramsPage() {
  const { lang } = useRouter();
  const [activeCategory, setActiveCategory] = useState('all');
  const filteredPrograms = filterByCategory(PROGRAMS, activeCategory);

  return (
    <div className="bg-white text-[#1f1f1f]">
      <PageHero
        kicker={t(UI.home.programsKicker, lang)}
        title={
          lang === 'hi'
            ? 'हमारी सेवाएँ एवं कार्यक्रम'
            : lang === 'mr'
              ? 'आमच्या सेवा आणि उपक्रम'
              : 'Our Services & Programs'
        }
        subtitle={
          lang === 'hi'
            ? 'सुरक्षित आश्रय, पौष्टिक भोजन, वस्त्र, चिकित्सा सहायता, पुनर्वास, परिवार पुनर्मिलन और आत्मनिर्भर जीवन मार्गदर्शन प्रदान करने वाली सात प्रमुख सहायता सेवाएँ।'
            : lang === 'mr'
              ? 'सुरक्षित निवारा, पौष्टिक भोजन, कपडे, वैद्यकीय मदत, पुनर्वसन, कौटुंबिक पुनर्मिलन आणि स्वावलंबी जीवनाचे मार्गदर्शन देणाऱ्या सात प्रमुख आधार सेवा.'
              : 'Seven core support services offering safe shelter, nutritious meals, clothing, medical assistance, rehabilitation, family reconnection, and independent living guidance.'
        }
        image={MEDIA_LIBRARY.foodNutrition.src}
        imageAlt={t(MEDIA_LIBRARY.foodNutrition.alt, lang)}
        imagePosition={MEDIA_LIBRARY.foodNutrition.objectPosition}
      />

      <section className="py-[88px] lg:py-[128px]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-wrap items-end justify-between gap-6 pb-10 border-b border-black/10">
            <div className="max-w-[600px]">
              <h2 className="text-[26px] sm:text-[32px] font-bold tracking-[-0.02em]">
                {lang === 'hi'
                  ? `हमारी सक्रिय सेवाएँ (${filteredPrograms.length})`
                  : lang === 'mr'
                    ? `आमचे सक्रिय सेवा उपक्रम (${filteredPrograms.length})`
                    : `Explore our services (${filteredPrograms.length})`}
              </h2>
              <p className="mt-2 text-[15px] leading-[1.6] text-[#555555]">
                {lang === 'hi'
                  ? 'प्रत्येक सेवा एक-दूसरे से जुड़ी है—संकट की रात में सुरक्षित आश्रय और भोजन से लेकर चिकित्सा उपचार, पुनर्वास और आत्मनिर्भर भविष्य तक।'
                  : lang === 'mr'
                    ? 'प्रत्येक उपक्रम एकमेकांशी जोडलेला आहे—संकटकाळात सुरक्षित निवारा आणि अन्नापासून वैद्यकीय उपचार, पुनर्वसन आणि स्वावलंबी भविष्यापर्यंत.'
                    : 'Each service works together as one complete path—from an urgent safe bed and warm meals today to healthcare, emotional care, and self-reliance tomorrow.'}
              </p>
            </div>
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filter programs by category"
            >
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat.key;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(cat.key)}
                    className={`px-4 py-2 text-[14px] font-medium rounded-[4px] transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#1f1f1f] text-white'
                        : 'bg-[#f4f4f2] text-[#444444] hover:bg-[#e8e8e4]'
                    }`}
                  >
                    {t(cat.label, lang)}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredPrograms.map((program) => (
              <Link
                key={program.slug}
                to={`/programs/${program.slug}`}
                className="group rounded-[8px] overflow-hidden border border-black/10 bg-white hover:shadow-[0_14px_34px_rgba(0,0,0,0.08)] transition-all duration-200 flex flex-col"
              >
                <div className="aspect-[16/11] w-full overflow-hidden bg-[#ece8e1] relative">
                  <img
                    src={program.media.src}
                    alt={t(program.media.alt, lang)}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                      program.media.objectPosition || 'object-center'
                    }`}
                  />
                  <span className="absolute top-3.5 left-3.5 bg-white/95 text-[#1f1f1f] text-[11px] font-semibold uppercase tracking-[0.06em] px-3 py-1 rounded-full">
                    {t(program.categoryLabel, lang)}
                  </span>
                </div>
                <div className="p-6 lg:p-7 flex-1 flex flex-col">
                  <h3 className="text-[22px] sm:text-[24px] font-semibold text-[#1f1f1f] group-hover:text-[#c85a38] transition-colors">
                    {t(program.title, lang)}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.65] text-[#555555] flex-1">
                    {t(program.shortDescription, lang)}
                  </p>
                  <div className="mt-5 pt-4 border-t border-black/10 flex items-center text-[13px] font-semibold text-[#1f1f1f]">
                    <span className="inline-flex items-center gap-1.5 text-[#c85a38]">
                      <ArrowUpRight className="w-4 h-4" />
                      {t(UI.nav.learnMore, lang)}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="surface-diagonal-ocean py-[84px] lg:py-[112px] text-white text-center">
        <div className="max-w-[720px] mx-auto px-5">
          <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#f1c777]">
            {t(UI.home.donationKicker, lang)}
          </p>
          <h2 className="mt-3 text-[32px] sm:text-[42px] font-bold leading-[1.1]">
            {t(UI.home.donationHeading, lang)}
          </h2>
          <p className="mt-4 text-[16px] text-white/80">{t(UI.home.donationSub, lang)}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/donate-now"
              className="px-8 py-3.5 rounded-[4px] bg-[#c85a38] hover:bg-[#b04b2c] text-white text-[14px] font-semibold transition-colors"
            >
              {t(UI.nav.donateNow, lang)}
            </Link>
            <Link
              to="/get-involved"
              className="px-8 py-3.5 rounded-[4px] border border-white/45 hover:bg-white hover:text-[#00344e] text-white text-[14px] font-medium transition-colors"
            >
              {t(UI.nav.becomeVolunteer, lang)}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
