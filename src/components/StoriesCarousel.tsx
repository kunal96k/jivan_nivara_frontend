import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ShieldCheck, HeartHandshake, FileText } from 'lucide-react';
import { Link, useRouter } from '../context/RouterContext';
import { useSiteConfig } from '../context/SiteConfigContext';
import { MEDIA_LIBRARY } from '../data/mediaLibrary';
import { stepCarouselIndex } from '../utils/ngoLogic';
import { KARUNA_EASE } from './KarunaMotion';

export function StoriesCarousel() {
  const { lang } = useRouter();
  const { config } = useSiteConfig();
  const stories = config.consentedStories;
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredSlot, setHoveredSlot] = useState<number | null>(null);

  // User-friendly Privacy-First Placeholder with exact Karuna hover-to-photo cross-fade cards & centered carousel arrows
  if (stories.length === 0) {
    const pillars = [
      {
        id: 'privacy',
        icon: ShieldCheck,
        image: MEDIA_LIBRARY.elderlyOutreach.src,
        imageAlt: MEDIA_LIBRARY.elderlyOutreach.alt[lang],
        imagePosition: MEDIA_LIBRARY.elderlyOutreach.objectPosition || 'object-top',
        badge:
          lang === 'hi'
            ? 'गरिमा और गोपनीयता'
            : lang === 'mr'
              ? 'सन्मान आणि गोपनीयता'
              : 'DIGNITY & PRIVACY',
        title:
          lang === 'hi'
            ? 'हर निवासी के आत्मसम्मान की रक्षा'
            : lang === 'mr'
              ? 'प्रत्येक रहिवाशाच्या आत्मसन्मानाची जपणूक'
              : 'Dignity Before Publicity',
        body:
          lang === 'hi'
            ? 'हमारे आश्रय केंद्र में सुरक्षा और सम्मान सर्वोपरि है। देखभाल और पुनर्वास की वास्तविक यात्राएँ केवल संबंधित व्यक्ति की इच्छा और सहमति से ही साझा की जाती हैं।'
            : lang === 'mr'
              ? 'आमच्या निवारा केंद्रात सुरक्षितता आणि सन्मान सर्वोच्च आहे. काळजी आणि पुनर्वसनाचे खरे प्रवास केवळ संबंधित व्यक्तीच्या संमतीनेच येथे मांडले जातात.'
              : 'Our shelter places safety and respect first. Personal journeys of healing are shared here only when residents feel ready and wish to tell their story.',
      },
      {
        id: 'journeys',
        icon: HeartHandshake,
        image: MEDIA_LIBRARY.heroShelter.src,
        imageAlt: MEDIA_LIBRARY.heroShelter.alt[lang],
        imagePosition: MEDIA_LIBRARY.heroShelter.objectPosition || 'object-center',
        badge:
          lang === 'hi'
            ? 'संकट से नई शुरुआत'
            : lang === 'mr'
              ? 'संकटातून नव्या सुरुवातीकडे'
              : 'PATH TO RECOVERY',
        title:
          lang === 'hi'
            ? 'सड़क की असुरक्षा से आत्मविश्वास की ओर'
            : lang === 'mr'
              ? 'रस्त्यावरील संकटातून नव्या आत्मविश्वासाकडे'
              : 'From Crisis to Renewed Strength',
        body:
          lang === 'hi'
            ? 'सुरक्षित छत, पौष्टिक भोजन, चिकित्सा सहायता और भावनात्मक संबल के सहारे बेघर महिलाएँ पुनः स्वास्थ्य और आत्मविश्वास पाती हैं तथा सुरक्षित परिवार पुनर्मिलन की ओर बढ़ती हैं।'
            : lang === 'mr'
              ? 'सुरक्षित निवारा, पौष्टिक अन्न, वैद्यकीय उपचार आणि भावनिक आधारातून बेघर महिला पुन्हा आरोग्य व आत्मविश्वास मिळवतात आणि सुरक्षित कुटुंब पुनर्मिलनाकडे वाटचाल करतात.'
              : 'Through safe shelter, warm meals, timely medical care, and gentle encouragement, women rebuild health, confidence, and pathways back to family or independent living.',
      },
      {
        id: 'nashik-updates',
        icon: FileText,
        image: MEDIA_LIBRARY.womenRehab.src,
        imageAlt: MEDIA_LIBRARY.womenRehab.alt[lang],
        imagePosition: MEDIA_LIBRARY.womenRehab.objectPosition || 'object-center',
        badge:
          lang === 'hi'
            ? 'सामुदायिक गतिविधियाँ'
            : lang === 'mr'
              ? 'सामुदायिक उपक्रम'
              : 'COMMUNITY IN ACTION',
        title:
          lang === 'hi'
            ? 'हमारा दैनिक सेवा कार्य देखें'
            : lang === 'mr'
              ? 'आमचे दैनंदिन सेवाकार्य पहा'
              : 'See Our Daily Shelter Work',
        body:
          lang === 'hi'
            ? 'आश्रय केंद्र की सेवा गतिविधियों, अन्नदान और वस्त्र सहयोग अभियानों के लिए कहानियाँ पृष्ठ देखें या @janiv_nivara_kendra इंस्टाग्राम पर जुड़ें।'
            : lang === 'mr'
              ? 'निवारा केंद्रातील उपक्रम, अन्नदान व वस्त्र संकलन मोहिमांची माहिती कथा पृष्ठावर किंवा @janiv_nivara_kendra इन्स्टाग्रामवर पहा.'
              : 'Learn how community kindness sustains daily care on our Stories page or follow shelter announcements at @janiv_nivara_kendra on Instagram.',
      },
    ];

    const centerIndex = (activeIndex + 1) % pillars.length;
    const orderedSlots = [
      pillars[(centerIndex - 1 + pillars.length) % pillars.length],
      pillars[centerIndex],
      pillars[(centerIndex + 1) % pillars.length],
    ];

    return (
      <div className="mt-12 lg:mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {orderedSlots.map((item, slotIdx) => {
            const Icon = item.icon;
            const isCenter = slotIdx === 1;
            const showPhoto = hoveredSlot !== null ? hoveredSlot === slotIdx : isCenter;

            return (
              <motion.div
                key={item.id}
                layout
                transition={{ duration: 0.45, ease: KARUNA_EASE }}
                onMouseEnter={() => setHoveredSlot(slotIdx)}
                onMouseLeave={() => setHoveredSlot(null)}
                className={`group relative rounded-[12px] overflow-hidden min-h-[460px] lg:min-h-[590px] flex flex-col justify-between p-8 transition-colors duration-500 cursor-pointer ${
                  showPhoto ? 'bg-[#1f1f1f] text-white' : 'bg-[#faecd2] text-[#1f1f1f]'
                }`}
              >
                {/* Full-bleed cross-fade photograph (exact Karuna hover/active reveal) */}
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  referrerPolicy="no-referrer"
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${item.imagePosition} ${
                    showPhoto ? 'opacity-100 scale-[1.03]' : 'opacity-0 scale-110'
                  }`}
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t from-black/88 via-black/42 to-black/15 transition-opacity duration-500 ${
                    showPhoto ? 'opacity-100' : 'opacity-0'
                  }`}
                  aria-hidden="true"
                />

                {/* Top row: subtle icon + floating white circular ↗ button on photo cards */}
                <div className="relative z-10 flex items-center justify-between">
                  <span
                    className={`w-10 h-10 rounded-full inline-flex items-center justify-center transition-all duration-300 ${
                      showPhoto
                        ? 'bg-black/35 backdrop-blur-sm text-[#f1c777] border border-white/15'
                        : 'bg-black/[0.06] text-[#c85a38]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <Link
                    to="/stories"
                    aria-label={item.title}
                    className={`w-11 h-11 rounded-full inline-flex items-center justify-center transition-all duration-300 ${
                      showPhoto
                        ? 'bg-white text-[#1f1f1f] shadow-md group-hover:scale-110 group-hover:bg-[#f1c777]'
                        : 'bg-black/[0.06] text-[#1f1f1f]/70 opacity-0 group-hover:opacity-100'
                    }`}
                  >
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>

                {/* Bottom copy block */}
                <div className="relative z-10 mt-auto pt-10">
                  <span
                    className={`inline-block text-[11px] font-semibold uppercase tracking-[0.06em] px-3.5 py-1.5 rounded-full transition-all duration-300 ${
                      showPhoto
                        ? 'bg-[#f1c777] text-[#1f1f1f] translate-y-0 opacity-100'
                        : 'bg-[#1f1f1f]/[0.07] text-[#1f1f1f]/75'
                    }`}
                  >
                    {item.badge}
                  </span>
                  <h3
                    className={`mt-4 text-[25px] lg:text-[28px] font-semibold leading-[1.2] tracking-[-0.025em] transition-colors duration-300 ${
                      showPhoto ? 'text-white' : 'text-[#1f1f1f]'
                    }`}
                  >
                    <Link to="/stories" className="after:absolute after:inset-0">
                      {item.title}
                    </Link>
                  </h3>
                  <p
                    className={`mt-3 text-[15px] leading-[1.6] transition-colors duration-300 ${
                      showPhoto ? 'text-white/85' : 'text-[#3a3a3a]/85'
                    }`}
                  >
                    {item.body}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Exact Karuna centered circular < > arrows */}
        <div className="mt-10 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setActiveIndex((curr) => stepCarouselIndex(curr, -1, pillars.length))}
            aria-label="Previous story highlight"
            className="w-12 h-12 rounded-full border border-black/20 text-[#1f1f1f] hover:bg-[#1f1f1f] hover:text-white hover:border-[#1f1f1f] hover:scale-105 active:scale-95 inline-flex items-center justify-center transition-all duration-200 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setActiveIndex((curr) => stepCarouselIndex(curr, 1, pillars.length))}
            aria-label="Next story highlight"
            className="w-12 h-12 rounded-full border border-black/20 text-[#1f1f1f] hover:bg-[#1f1f1f] hover:text-white hover:border-[#1f1f1f] hover:scale-105 active:scale-95 inline-flex items-center justify-center transition-all duration-200 cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  // When consented stories exist in CMS, show the exact Karuna 3-card interactive carousel
  const total = stories.length;
  const visibleIndices =
    total >= 3
      ? [
          stepCarouselIndex(activeIndex, -1, total),
          activeIndex,
          stepCarouselIndex(activeIndex, 1, total),
        ]
      : stories.map((_, i) => i);

  return (
    <div className="mt-12 lg:mt-16">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {visibleIndices.map((storyIdx, slotIdx) => {
          const story = stories[storyIdx];
          const isCenter = total >= 3 ? slotIdx === 1 : slotIdx === 0;
          const showPhoto = hoveredSlot !== null ? hoveredSlot === slotIdx : isCenter;
          const title = lang === 'hi' ? story.titleHi : lang === 'mr' ? story.titleMr : story.titleEn;
          const summary =
            lang === 'hi' ? story.summaryHi : lang === 'mr' ? story.summaryMr : story.summaryEn;

          return (
            <Link
              key={`${story.id}-${slotIdx}`}
              to={`/stories/${story.slug}`}
              onMouseEnter={() => setHoveredSlot(slotIdx)}
              onMouseLeave={() => setHoveredSlot(null)}
              className={`group relative rounded-[12px] overflow-hidden min-h-[460px] lg:min-h-[590px] flex flex-col justify-between p-8 transition-colors duration-500 ${
                showPhoto ? 'bg-[#1f1f1f] text-white' : 'bg-[#faecd2] text-[#1f1f1f]'
              }`}
            >
              <img
                src={MEDIA_LIBRARY.heroShelter.src}
                alt={title}
                referrerPolicy="no-referrer"
                className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  showPhoto ? 'opacity-100 scale-[1.03]' : 'opacity-0 scale-110'
                }`}
              />
              <div
                className={`absolute inset-0 bg-gradient-to-t from-black/88 via-black/42 to-black/15 transition-opacity duration-500 ${
                  showPhoto ? 'opacity-100' : 'opacity-0'
                }`}
                aria-hidden="true"
              />
              <div className="relative z-10 flex items-center justify-between">
                <span className={`text-[12px] font-medium ${showPhoto ? 'text-white/80' : 'text-[#1f1f1f]/60'}`}>
                  {story.publishedDate}
                </span>
                <span
                  className={`w-11 h-11 rounded-full inline-flex items-center justify-center transition-all duration-300 ${
                    showPhoto
                      ? 'bg-white text-[#1f1f1f] shadow-md group-hover:scale-110 group-hover:bg-[#f1c777]'
                      : 'bg-black/[0.06] text-[#1f1f1f]'
                  }`}
                >
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
              <div className="relative z-10 mt-auto">
                <span
                  className={`inline-block text-[11px] font-semibold uppercase tracking-[0.06em] px-3.5 py-1.5 rounded-full ${
                    showPhoto ? 'bg-[#f1c777] text-[#1f1f1f]' : 'bg-[#1f1f1f]/[0.08] text-[#1f1f1f]'
                  }`}
                >
                  {lang === 'hi' ? 'सहमति-सत्यापित' : lang === 'mr' ? 'संमती-पडताळणीकृत' : 'CONSENT VERIFIED'}
                </span>
                <h3 className="mt-4 text-[26px] lg:text-[28px] font-semibold leading-[1.2] tracking-[-0.025em]">
                  {title}
                </h3>
                <p className={`mt-2.5 text-[15px] leading-[1.6] ${showPhoto ? 'text-white/85' : 'text-[#3a3a3a]/85'}`}>
                  {summary}
                </p>
              </div>
            </Link>
          );
        })}
      </div>

      {total > 1 && (
        <div className="mt-10 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setActiveIndex((curr) => stepCarouselIndex(curr, -1, total))}
            aria-label="Previous story"
            className="w-12 h-12 rounded-full border border-black/20 text-[#1f1f1f] hover:bg-[#1f1f1f] hover:text-white hover:border-[#1f1f1f] hover:scale-105 active:scale-95 inline-flex items-center justify-center transition-all duration-200 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setActiveIndex((curr) => stepCarouselIndex(curr, 1, total))}
            aria-label="Next story"
            className="w-12 h-12 rounded-full border border-black/20 text-[#1f1f1f] hover:bg-[#1f1f1f] hover:text-white hover:border-[#1f1f1f] hover:scale-105 active:scale-95 inline-flex items-center justify-center transition-all duration-200 cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
