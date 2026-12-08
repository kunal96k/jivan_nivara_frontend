import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, ArrowUpRight, ChevronLeft, ChevronRight, HeartHandshake, Maximize2, X } from 'lucide-react';
import { Link, useRouter } from '../context/RouterContext';
import { useSiteConfig } from '../context/SiteConfigContext';
import { MEDIA_LIBRARY, SHELTER_STORY_VIDEO } from '../data/mediaLibrary';
import {
  BLOG_POSTS,
  IMPACT_METRIC_DEFINITIONS,
  PROGRAMS,
} from '../data/siteData';
import { t } from '../i18n/types';
import { UI } from '../i18n/uiStrings';
import { formatInr, SUGGESTED_DONATION_AMOUNTS_INR } from '../utils/ngoLogic';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { BrandLogo, BrandMark } from '../components/BrandMark';
import { DottedMapBg } from '../components/DottedMapBg';
import { InstagramStrip } from '../components/InstagramStrip';
import {
  KARUNA_EASE,
  KarunaCurvePath,
  KarunaRollLabel,
  KarunaSplitHeading,
  ScrollRevealParagraph,
} from '../components/KarunaMotion';
import { StoriesCarousel } from '../components/StoriesCarousel';

function parseVerifiedCounter(raw: string): { target: number; prefix: string; suffix: string } | null {
  const match = raw.trim().match(/^([^\d]*)(\d[\d,]*)(.*)$/);
  if (!match) return null;
  const num = Number(match[2].replace(/,/g, ''));
  if (!Number.isFinite(num) || num <= 0) return null;
  return { target: num, prefix: match[1] || '', suffix: match[3] || '' };
}

function HeroHighlightBadges({
  variant,
  lang,
}: {
  variant: 'dark' | 'light';
  lang: 'en' | 'hi' | 'mr';
}) {
  const isDark = variant === 'dark';
  return (
    <div
      className={
        isDark
          ? 'flex flex-col items-start gap-2 xl:gap-2.5 mb-3 xl:mb-4 w-full'
          : 'flex flex-col items-start sm:flex-row sm:flex-wrap gap-2.5 mb-4'
      }
    >
      {UI.hero.highlightBadges.map((badge, idx) => (
        <span
          key={idx}
          className={`inline-flex items-center gap-2.5 px-3.5 py-1.5 xl:px-4 xl:py-2 rounded-full border text-[12.5px] ${
            isDark
              ? 'xl:text-[13.5px] border-white/25 bg-black/30 backdrop-blur-md text-white shadow-sm'
              : 'border-black/10 bg-[#f6f6f4] text-[#1f1f1f]'
          } font-medium`}
        >
          <span
            className={`w-2 h-2 rounded-full bg-[#f1c777] shrink-0 ${
              isDark ? '' : 'ring-1 ring-[#c85a38]/25'
            }`}
            aria-hidden="true"
          />
          <span>{t(badge, lang)}</span>
        </span>
      ))}
    </div>
  );
}

function HeroSupportCard({
  floating = false,
  lang,
}: {
  floating?: boolean;
  lang: 'en' | 'hi' | 'mr';
}) {
  return (
    <div
      className={`w-full bg-white rounded-[8px] text-[#1f1f1f] ${
        floating
          ? 'p-5 xl:p-6 shadow-[0_24px_60px_rgba(0,0,0,0.32)]'
          : 'p-6 border border-black/10 shadow-sm'
      }`}
    >
      <div className="flex items-center">
        <BrandLogo size="sm" />
      </div>
      <div
        className={`${
          floating ? 'mt-3.5 xl:mt-5 w-10 h-10 xl:w-11 xl:h-11' : 'mt-4 w-11 h-11'
        } rounded-full bg-[#fdf2ee] text-[#c85a38] inline-flex items-center justify-center`}
      >
        <HeartHandshake className="w-5 h-5" />
      </div>
      <h2
        className={`${
          floating
            ? 'mt-3 xl:mt-4 text-[19px] xl:text-[21px] tracking-[-0.02em]'
            : 'mt-3.5 text-[21px]'
        } font-bold leading-[1.22] text-[#1f1f1f]`}
      >
        {t(UI.hero.cardTitle, lang)}
      </h2>
      <p
        className={`${
          floating ? 'mt-2 xl:mt-2.5 text-[13.5px] xl:text-[14px]' : 'mt-2 text-[14px]'
        } leading-[1.5] text-[#3a3a3a]/85`}
      >
        {t(UI.hero.cardBody, lang)}
      </p>
      <Link
        to="/donate-now"
        className={`group w-full inline-flex items-center justify-center px-5 rounded-[4px] bg-[#c85a38] hover:bg-[#b04b2c] text-white text-[14px] font-medium transition-colors duration-200 ${
          floating ? 'mt-4 xl:mt-5 h-[42px] xl:h-[46px]' : 'mt-5 h-[46px]'
        }`}
      >
        <KarunaRollLabel>{t(UI.nav.donateNow, lang)}</KarunaRollLabel>
      </Link>
    </div>
  );
}

const FEATURED_OCEAN_AMOUNTS = [
  {
    amount: 251,
    note: {
      en: 'Supports daily shelter meals & warmth',
      hi: 'दैनिक भोजन व आश्रय सहयोग हेतु',
      mr: 'दैनंदिन भोजन व निवारा आधारासाठी',
    },
  },
  {
    amount: 501,
    note: {
      en: 'Most chosen community contribution',
      hi: 'सर्वाधिक चुना गया सामुदायिक योगदान',
      mr: 'सर्वाधिक निवडलेले सामुदायिक योगदान',
    },
  },
  {
    amount: 1001,
    note: {
      en: 'Supports clothing, care & medical aid',
      hi: 'वस्त्र, देखभाल और चिकित्सा सहायता हेतु',
      mr: 'कपडे, काळजी व वैद्यकीय मदतीसाठी',
    },
  },
] as const;

export function HomePage() {
  const { lang } = useRouter();
  const { config } = useSiteConfig();
  const [selectedTier, setSelectedTier] = useState<number>(501);
  const [desktopProgramStart, setDesktopProgramStart] = useState(0);
  const [mobileProgramPage, setMobileProgramPage] = useState(0);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const inlineVideoRef = useRef<HTMLVideoElement | null>(null);
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (!videoModalOpen) {
      inlineVideoRef.current?.play().catch(() => {});
      return;
    }
    inlineVideoRef.current?.pause();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setVideoModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [videoModalOpen]);

  const visibleDesktopPrograms = [
    PROGRAMS[desktopProgramStart % PROGRAMS.length],
    PROGRAMS[(desktopProgramStart + 1) % PROGRAMS.length],
    PROGRAMS[(desktopProgramStart + 2) % PROGRAMS.length],
  ];

  const publishedMetrics = IMPACT_METRIC_DEFINITIONS.map((def) => ({
    ...def,
    verifiedValue: config.impactMetrics[def.key],
  }));
  const hasAnyVerifiedMetric = publishedMetrics.some((m) => Boolean(m.verifiedValue));

  const differenceOffsets = ['lg:mt-[195px]', 'lg:mt-[105px]', 'lg:mt-0'];

  return (
    <div className="bg-white text-[#1f1f1f]">
      {/* SECTION 1 & 2: HERO SECTION (Exact Karuna full-bleed framing fitted cleanly within 100vh) */}
      <section className="relative bg-white">
        <div className="relative min-h-[78svh] sm:min-h-[80svh] lg:h-[100dvh] lg:min-h-[560px] lg:max-h-[920px] w-full overflow-hidden flex items-end bg-[#1a1816]">
          <motion.img
            initial={{ scale: 1.08, opacity: 0.9 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.25, ease: KARUNA_EASE }}
            src={MEDIA_LIBRARY.heroShelter.src}
            alt={t(MEDIA_LIBRARY.heroShelter.alt, lang)}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-[50%_58%] will-change-transform"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/45 to-black/52"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 lg:bg-gradient-to-r lg:from-black/52 lg:via-black/18 lg:to-transparent"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-black/68 via-black/34 to-transparent"
            aria-hidden="true"
          />

          {/* Hero Inner Content */}
          <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 pt-24 sm:pt-28 lg:pt-[96px] pb-9 sm:pb-11 lg:pb-9 xl:pb-14 flex flex-col lg:flex-row lg:items-end justify-between gap-6 xl:gap-10">
            {/* Left Headline Block (Karuna clean layout: yellow pill -> staggered kinetic h1 -> subtitle) */}
            <div className="max-w-[740px]">
              <motion.span
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: KARUNA_EASE }}
                className="inline-block bg-[#f1c777] text-[#1f1f1f] text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.06em] px-3.5 py-1.5 rounded-full"
              >
                {t(UI.hero.badge, lang)}
              </motion.span>

              <KarunaSplitHeading
                text={t(UI.hero.headline, lang)}
                lang={lang}
                className={
                  lang === 'en'
                    ? 'mt-3.5 lg:mt-4 text-[clamp(2.15rem,4.6vw,5.1rem)] lg:text-[clamp(2.5rem,min(4.8vw,7.4vh),5.1rem)] font-bold leading-[0.98] tracking-[-0.04em] text-white'
                    : 'mt-3.5 lg:mt-4 text-[clamp(1.95rem,4vw,4.25rem)] lg:text-[clamp(2.2rem,min(4.1vw,6.4vh),4.25rem)] font-bold leading-[1.1] tracking-[-0.025em] text-white'
                }
              />

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.32, ease: KARUNA_EASE }}
                className="mt-3.5 lg:mt-4 text-[14.5px] sm:text-[16px] lg:text-[clamp(0.92rem,1.8vh,1.125rem)] leading-[1.55] text-white/90 max-w-[590px]"
              >
                {t(UI.hero.subheadline, lang)}
              </motion.p>
            </div>

            {/* Right Hero Badges + White Impact Card */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.78, delay: 0.22, ease: KARUNA_EASE }}
              className="hidden lg:flex flex-col items-start w-[300px] xl:w-[324px] shrink-0"
            >
              <HeroHighlightBadges variant="dark" lang={lang} />
              <HeroSupportCard floating lang={lang} />
            </motion.div>
          </div>
        </div>

        {/* Mobile & Tablet Hero Badges + Card */}
        <div className="lg:hidden px-5 sm:px-8 pt-6 pb-4 bg-white">
          <HeroHighlightBadges variant="light" lang={lang} />
          <HeroSupportCard lang={lang} />
        </div>
      </section>

      {/* SECTION 3: OUR IMPACT SECTION (Exact Karuna scroll-scrubbed text reveal + tall mint columns + #178980 bar) */}
      <section className="py-[104px] sm:py-[136px] lg:py-[180px] bg-white">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="text-center max-w-[960px] mx-auto">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, ease: KARUNA_EASE }}
              className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#c85a38]"
            >
              {t(UI.home.impactKicker, lang)}
            </motion.p>
            <ScrollRevealParagraph
              text={t(UI.home.impactStatement, lang)}
              className="mt-5 text-[23px] sm:text-[31px] lg:text-[36px] font-semibold leading-[1.35] tracking-[-0.025em] text-[#1f1f1f]"
            />
          </div>

          {/* 5 Core Impact Pillars with exact Karuna mint strip #e0f0ef & teal bar #178980 */}
          <div className="mt-16 lg:mt-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {publishedMetrics.map((metric, idx) => {
              const parsedCounter = metric.verifiedValue
                ? parseVerifiedCounter(metric.verifiedValue)
                : null;
              return (
                <motion.div
                  key={metric.key}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.05 }}
                  variants={{
                    hidden: { opacity: 0, y: 24 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.6, delay: idx * 0.07, ease: KARUNA_EASE },
                    },
                  }}
                  className="group relative min-h-[235px] flex flex-col justify-between pt-8 pb-6 pl-6 pr-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1"
                >
                  <div
                    className="absolute inset-y-0 left-0 w-[46%] bg-[#e0f0ef] rounded-[2px] pointer-events-none transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-[54%]"
                    aria-hidden="true"
                  />
                  <div className="relative z-10">
                    {metric.verifiedValue ? (
                      <div className="text-[44px] lg:text-[52px] font-bold leading-[1] tracking-[-0.03em] text-[#1f1f1f] tabular-nums">
                        {parsedCounter ? (
                          <AnimatedCounter
                            target={parsedCounter.target}
                            prefix={parsedCounter.prefix}
                            suffix={parsedCounter.suffix}
                            formatIndian
                          />
                        ) : (
                          metric.verifiedValue
                        )}
                      </div>
                    ) : (
                      <span className="inline-block text-[12px] font-bold uppercase tracking-[0.08em] text-[#178980]">
                        0{idx + 1}
                      </span>
                    )}
                    <h3 className="mt-3.5 text-[16px] font-semibold leading-[1.35] text-[#1f1f1f]">
                      {t(metric.label, lang)}
                    </h3>
                    <p className="mt-2 text-[13px] leading-[1.55] text-[#3a3a3a]/80">
                      {t(metric.description, lang)}
                    </p>
                  </div>

                  <div className="relative z-10 mt-8 h-[2.5px] w-full bg-black/[0.08] overflow-hidden">
                    <motion.div
                      variants={{
                        hidden: { scaleX: 0 },
                        visible: {
                          scaleX: metric.verifiedValue ? 0.88 : 0.48,
                          transition: { duration: 0.85, delay: 0.12 + idx * 0.07, ease: KARUNA_EASE },
                        },
                      }}
                      className="h-full w-full bg-[#178980] origin-left"
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>

          {!hasAnyVerifiedMetric && (
            <p className="mt-9 text-center text-[13px] text-[#3a3a3a]/70">
              {t(UI.home.impactPendingBadge, lang)}
            </p>
          )}
        </div>
      </section>

      {/* SECTION 4: OUR STORY / ABOUT SECTION (Exact Karuna dual rounded image hover zoom + 52px split copy) */}
      <section className="pb-[88px] sm:pb-[112px] lg:pb-[132px] bg-white">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.72, ease: KARUNA_EASE }}
              className="group lg:col-span-7 relative rounded-[10px] overflow-hidden aspect-[16/11] lg:aspect-auto lg:min-h-[540px] bg-[#ece8e1]"
            >
              <img
                src={MEDIA_LIBRARY.safeShelter.src}
                alt={t(MEDIA_LIBRARY.safeShelter.alt, lang)}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] ${
                  MEDIA_LIBRARY.safeShelter.objectPosition || 'object-center'
                }`}
              />
              <div
                className="absolute bottom-6 left-6 sm:bottom-8 sm:left-8 text-white drop-shadow-md"
                aria-hidden="true"
              >
                <BrandMark className="w-16 h-16 sm:w-20 sm:h-20" color="#FFFFFF" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.72, delay: 0.12, ease: KARUNA_EASE }}
              className="group lg:col-span-5 relative rounded-[10px] overflow-hidden aspect-[4/4.2] lg:aspect-auto lg:min-h-[540px] bg-[#ece8e1]"
            >
              <img
                src={MEDIA_LIBRARY.elderlyOutreach.src}
                alt={t(MEDIA_LIBRARY.elderlyOutreach.alt, lang)}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] ${
                  MEDIA_LIBRARY.elderlyOutreach.objectPosition || 'object-top'
                }`}
              />
              <svg
                viewBox="0 0 64 64"
                className="absolute top-6 right-6 sm:top-7 sm:right-7 w-14 h-14 sm:w-16 sm:h-16 drop-shadow-sm"
                aria-hidden="true"
              >
                <path
                  d="M14 14C24 6 48 10 54 22C60 34 48 54 34 56C20 58 6 44 6 28C6 20 9 18 14 14Z"
                  fill="#F1C777"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                />
              </svg>
            </motion.div>
          </div>

          <div className="mt-14 lg:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.65, ease: KARUNA_EASE }}
              className="lg:col-span-5"
            >
              <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#c85a38]">
                {t(UI.home.ourStoryKicker, lang)}
              </p>
              <h2 className="mt-3 text-[34px] sm:text-[44px] lg:text-[52px] font-bold leading-[1.04] tracking-[-0.02em] text-[#1f1f1f]">
                {t(UI.home.ourStoryHeading, lang)}
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.65, delay: 0.1, ease: KARUNA_EASE }}
              className="lg:col-span-6 lg:col-start-7 text-[15px] sm:text-[16px] leading-[1.75] text-[#3a3a3a] space-y-5"
            >
              <p>{t(UI.home.ourStoryP1, lang)}</p>
              <p>{t(UI.home.ourStoryP2, lang)}</p>
              <div className="pt-3 flex flex-wrap gap-3">
                <Link
                  to="/about"
                  className="group inline-flex items-center justify-center h-[48px] px-7 rounded-[4px] bg-[#1f1f1f] hover:bg-[#3a3a3a] text-white text-[14px] font-medium transition-colors duration-200"
                >
                  <KarunaRollLabel>{t(UI.nav.knowOurMission, lang)}</KarunaRollLabel>
                </Link>
                <Link
                  to="/programs"
                  className="group inline-flex items-center justify-center h-[48px] px-6 rounded-[4px] border border-black/20 hover:bg-[#faecd2] hover:border-[#f1c777] text-[#1f1f1f] text-[14px] font-medium transition-colors duration-200"
                >
                  <KarunaRollLabel>{t(UI.nav.viewPrograms, lang)}</KarunaRollLabel>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 4B: VIDEO STORY FEATURE (Real Shelter Moments & Care Ethos) */}
      <section className="py-[84px] sm:py-[108px] lg:py-[132px] bg-[#fbf1dc]/45 border-y border-[#f1c777]/35">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.68, ease: KARUNA_EASE }}
              className="lg:col-span-5 flex flex-col items-center lg:items-start"
            >
              <button
                type="button"
                onClick={() => setVideoModalOpen(true)}
                aria-label={t(UI.home.shelterVideo.watchCaption, lang)}
                className="group relative w-full max-w-[320px] sm:max-w-[350px] rounded-[16px] overflow-hidden bg-[#141413] border border-black/10 shadow-[0_22px_54px_rgba(0,0,0,0.16)] cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c85a38]"
              >
                <div className="aspect-[9/16] w-full bg-[#141413]">
                  <video
                    ref={inlineVideoRef}
                    src={SHELTER_STORY_VIDEO.src}
                    poster={SHELTER_STORY_VIDEO.poster}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-label={t(SHELTER_STORY_VIDEO.title, lang)}
                    className="w-full h-full object-contain bg-[#141413]"
                  />
                </div>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-black/55 backdrop-blur-sm text-white border border-white/25 inline-flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#c85a38]"
                >
                  <Maximize2 className="w-4 h-4" />
                </span>
              </button>
              <p className="mt-3 text-[12.5px] font-medium text-[#555555] text-center lg:text-left">
                {t(UI.home.shelterVideo.watchCaption, lang)}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.65, delay: 0.08, ease: KARUNA_EASE }}
              className="lg:col-span-7"
            >
              <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#c85a38]">
                {t(UI.home.shelterVideo.kicker, lang)}
              </p>
              <h2 className="mt-3 text-[30px] sm:text-[40px] lg:text-[46px] font-bold leading-[1.08] tracking-[-0.025em] text-[#1f1f1f]">
                {t(UI.home.shelterVideo.heading, lang)}
              </h2>
              <div className="mt-5 space-y-4 text-[15.5px] sm:text-[16px] leading-[1.75] text-[#3a3a3a]">
                <p>{t(UI.home.shelterVideo.p1, lang)}</p>
                <p>{t(UI.home.shelterVideo.p2, lang)}</p>
              </div>

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {UI.home.shelterVideo.highlights.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-3.5 rounded-[8px] bg-white border border-black/[0.08] shadow-2xs"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#0f6d66] shrink-0 mt-0.5" />
                    <span className="text-[13.5px] font-semibold leading-[1.4] text-[#1f1f1f]">
                      {t(item, lang)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/donate-now"
                  className="group inline-flex items-center justify-center h-[48px] px-7 rounded-[4px] bg-[#c85a38] hover:bg-[#b04b2c] text-white text-[14px] font-semibold transition-colors duration-200"
                >
                  <KarunaRollLabel>{t(UI.nav.donateNow, lang)}</KarunaRollLabel>
                </Link>
                <Link
                  to="/about"
                  className="group inline-flex items-center justify-center h-[48px] px-6 rounded-[4px] border border-black/20 bg-white hover:bg-[#1f1f1f] hover:text-white text-[#1f1f1f] text-[14px] font-medium transition-colors duration-200"
                >
                  <KarunaRollLabel>{t(UI.nav.knowOurMission, lang)}</KarunaRollLabel>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 5: OUR SERVICES / PROGRAMS (Exact Karuna #1f1f1f diagonal band + 437x377 tall cards + hover zoom & arrow glide) */}
      <section className="surface-diagonal-dark py-[116px] sm:py-[150px] lg:py-[190px] text-white">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.65, ease: KARUNA_EASE }}
            className="text-center max-w-[700px] mx-auto"
          >
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#c85a38]">
              {t(UI.home.programsKicker, lang)}
            </p>
            <h2 className="mt-3 text-[34px] sm:text-[44px] lg:text-[52px] font-bold leading-[1.04] tracking-[-0.02em] text-white">
              {t(UI.home.programsHeading, lang)}
            </h2>
          </motion.div>

          {/* Desktop 3-Card Carousel with exact Karuna tall 7:6 photo cards & smooth AnimatePresence glide */}
          <div className="mt-14 lg:mt-16 hidden md:block">
            <AnimatePresence mode="wait">
              <motion.div
                key={desktopProgramStart}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.36, ease: KARUNA_EASE }}
                className="grid md:grid-cols-3 gap-6"
              >
                {visibleDesktopPrograms.map((program) => (
                  <Link
                    key={program.slug}
                    to={`/programs/${program.slug}`}
                    className="group bg-[#242424]/90 border border-white/[0.1] hover:border-white/[0.3] rounded-[8px] overflow-hidden flex flex-col transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[0_22px_50px_rgba(0,0,0,0.35)]"
                  >
                    <div className="aspect-[437/377] w-full overflow-hidden bg-[#2b2b2b]">
                      <img
                        src={program.media.src}
                        alt={t(program.media.alt, lang)}
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07] ${
                          program.media.objectPosition || 'object-center'
                        }`}
                      />
                    </div>
                    <div className="p-7 flex-1 flex flex-col">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#f1c777]">
                        {t(program.categoryLabel, lang)}
                      </span>
                      <h3 className="mt-2 text-[24px] lg:text-[28px] font-semibold leading-[1.25] tracking-[-0.03em] text-white group-hover:text-[#f1c777] transition-colors duration-200">
                        {t(program.title, lang)}
                      </h3>
                      <p className="mt-3 text-[15px] leading-[1.6] text-white/70 flex-1">
                        {t(program.shortDescription, lang)}
                      </p>
                      <div className="mt-7 pt-4 border-t border-white/[0.12] flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-white/85 group-hover:text-white transition-colors">
                        <ArrowUpRight className="w-4 h-4 text-[#f1c777] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:-translate-y-1" />
                        <span>{t(UI.nav.learnMore, lang)}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </motion.div>
            </AnimatePresence>

            <div className="mt-10 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                {PROGRAMS.map((p, idx) => (
                  <button
                    key={p.slug}
                    type="button"
                    aria-label={`Show ${t(p.title, lang)}`}
                    onClick={() => setDesktopProgramStart(idx)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      desktopProgramStart === idx
                        ? 'w-8 bg-[#f1c777]'
                        : 'w-2 bg-white/25 hover:bg-white/55'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-3">
                <Link
                  to="/programs"
                  className="group inline-flex items-center justify-center h-[44px] px-5 rounded-[4px] border border-white/25 hover:border-white hover:bg-white hover:text-[#1f1f1f] text-white text-[13px] font-medium transition-all duration-200"
                >
                  <KarunaRollLabel>
                    {t(UI.nav.viewPrograms, lang)} ({PROGRAMS.length})
                  </KarunaRollLabel>
                </Link>
                <button
                  type="button"
                  aria-label="Previous services"
                  onClick={() =>
                    setDesktopProgramStart((p) => (p - 1 + PROGRAMS.length) % PROGRAMS.length)
                  }
                  className="w-11 h-11 rounded-full border border-white/25 hover:border-[#f1c777] hover:bg-[#f1c777] hover:text-[#1f1f1f] hover:scale-105 active:scale-95 text-white inline-flex items-center justify-center transition-all duration-200 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next services"
                  onClick={() => setDesktopProgramStart((p) => (p + 1) % PROGRAMS.length)}
                  className="w-11 h-11 rounded-full border border-white/25 hover:border-[#f1c777] hover:bg-[#f1c777] hover:text-[#1f1f1f] hover:scale-105 active:scale-95 text-white inline-flex items-center justify-center transition-all duration-200 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Interactive Carousel for Programs */}
          <div className="mt-10 md:hidden">
            {(() => {
              const activeProgram = PROGRAMS[mobileProgramPage];
              return (
                <Link
                  to={`/programs/${activeProgram.slug}`}
                  className="block bg-[#242424] border border-white/[0.12] rounded-[8px] overflow-hidden"
                >
                  <div className="aspect-[437/377] w-full overflow-hidden bg-[#2b2b2b]">
                    <img
                      src={activeProgram.media.src}
                      alt={t(activeProgram.media.alt, lang)}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover ${
                        activeProgram.media.objectPosition || 'object-center'
                      }`}
                    />
                  </div>
                  <div className="p-6">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.07em] text-[#f1c777]">
                      {t(activeProgram.categoryLabel, lang)}
                    </span>
                    <h3 className="mt-1.5 text-[24px] font-semibold text-white">
                      {t(activeProgram.title, lang)}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-[1.6] text-white/70">
                      {t(activeProgram.shortDescription, lang)}
                    </p>
                    <div className="mt-5 pt-4 border-t border-white/[0.1] flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.07em] text-white/85">
                      <ArrowUpRight className="w-4 h-4 text-[#f1c777]" />
                      <span>{t(UI.nav.learnMore, lang)}</span>
                    </div>
                  </div>
                </Link>
              );
            })()}
            <div className="mt-6 flex items-center justify-center gap-4">
              <button
                type="button"
                aria-label="Previous program"
                onClick={() =>
                  setMobileProgramPage((p) => (p - 1 + PROGRAMS.length) % PROGRAMS.length)
                }
                className="w-11 h-11 rounded-full border border-white/25 text-white inline-flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-[13px] text-white/70 tabular-nums">
                {mobileProgramPage + 1} / {PROGRAMS.length}
              </span>
              <button
                type="button"
                aria-label="Next program"
                onClick={() => setMobileProgramPage((p) => (p + 1) % PROGRAMS.length)}
                className="w-11 h-11 rounded-full border border-white/25 text-white inline-flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: MAKE A DIFFERENCE (Exact Karuna S-curve with arrowhead pathLength draw + 3 glowing nodes + 180px watermark digits) */}
      <section className="py-[116px] sm:py-[150px] lg:py-[190px] bg-white overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.65, ease: KARUNA_EASE }}
            className="max-w-[500px]"
          >
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#c85a38]">
              {t(UI.home.differenceKicker, lang)}
            </p>
            <h2 className="mt-3 text-[34px] sm:text-[44px] lg:text-[52px] font-bold leading-[1.04] tracking-[-0.02em] text-[#1f1f1f]">
              {t(UI.home.differenceHeading, lang)}
            </h2>
            <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.65] text-[#3a3a3a]/85">
              {t(UI.home.differenceIntro, lang)}
            </p>
            <div className="mt-7">
              <Link
                to="/contact"
                className="group inline-flex items-center justify-center h-[48px] px-7 rounded-[4px] bg-[#1f1f1f] hover:bg-[#3a3a3a] text-white text-[14px] font-medium transition-colors duration-200"
              >
                <KarunaRollLabel>{t(UI.nav.contactUs, lang)}</KarunaRollLabel>
              </Link>
            </div>
          </motion.div>

          <div className="relative mt-14 lg:mt-4">
            <KarunaCurvePath />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-12 relative z-10">
              {UI.home.steps.map((step, idx) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.6, delay: 0.15 + idx * 0.16, ease: KARUNA_EASE }}
                  className={`group relative ${differenceOffsets[idx]}`}
                >
                  {/* Glowing Karuna node sitting directly along the terracotta S-curve */}
                  <div
                    className="w-14 h-14 rounded-full bg-white shadow-[0_10px_30px_rgba(0,0,0,0.09)] border border-black/[0.05] inline-flex items-center justify-center mb-7 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
                    aria-hidden="true"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#f1f0ef] border border-black/[0.08] transition-colors duration-300 group-hover:bg-[#f1c777]/60" />
                  </div>

                  <div className="relative pr-8">
                    <span
                      className="pointer-events-none select-none absolute -top-12 right-0 text-[150px] lg:text-[180px] font-bold leading-[0.8] tracking-[-0.05em] text-black/[0.045] transition-colors duration-300 group-hover:text-[#c85a38]/[0.08]"
                      aria-hidden="true"
                    >
                      {step.num}
                    </span>
                    <h3 className="relative z-10 text-[24px] lg:text-[26px] font-semibold tracking-[-0.025em] text-[#1f1f1f]">
                      {t(step.title, lang)}
                    </h3>
                    <p className="relative z-10 mt-3 text-[15px] leading-[1.65] text-[#3a3a3a]/85 max-w-[350px]">
                      {t(step.description, lang)}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: STORIES OF HOPE & DIGNITY (Exact Karuna hover-to-photo reveal carousel) */}
      <section className="pb-[116px] sm:pb-[156px] lg:pb-[190px] bg-white">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.65, ease: KARUNA_EASE }}
            className="text-center max-w-[680px] mx-auto"
          >
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#c85a38]">
              {t(UI.home.storiesKicker, lang)}
            </p>
            <h2 className="mt-3 text-[34px] sm:text-[44px] lg:text-[52px] font-bold leading-[1.04] tracking-[-0.02em] text-[#1f1f1f]">
              {t(UI.home.storiesHeading, lang)}
            </h2>
            <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.65] text-[#3a3a3a]/85">
              {t(UI.home.storiesIntro, lang)}
            </p>
          </motion.div>

          <StoriesCarousel />
        </div>
      </section>

      {/* SECTION 8: NASHIK MISSION BANNER (Exact Karuna Dotted Map + Honey-Gold Highlight Pill) */}
      <section className="relative py-[116px] sm:py-[156px] lg:py-[208px] bg-white overflow-hidden">
        <div className="absolute inset-0 max-w-[1380px] mx-auto px-4 flex items-center justify-center">
          <DottedMapBg />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.7, ease: KARUNA_EASE }}
          className="relative z-10 max-w-[840px] mx-auto px-5 sm:px-8 text-center"
        >
          <div className="inline-flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <span className="inline-block bg-[#f1c777] text-[#1f1f1f] px-4 py-1.5 rounded-[4px] text-[36px] sm:text-[46px] lg:text-[52px] font-bold leading-none tracking-[-0.03em]">
              {t(UI.home.bannerHighlight, lang)}
            </span>
            <h2 className="text-[34px] sm:text-[44px] lg:text-[48px] font-bold leading-none tracking-[-0.03em] text-[#1f1f1f]">
              {t(UI.home.bannerHeading, lang)}
            </h2>
          </div>

          <p className="mt-7 text-[19px] sm:text-[24px] lg:text-[26px] font-semibold leading-[1.4] tracking-[-0.015em] text-[#1f1f1f]">
            {t(UI.home.bannerBody, lang)}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/get-involved"
              className="group inline-flex items-center justify-center h-[48px] px-8 rounded-[4px] bg-[#c85a38] hover:bg-[#b04b2c] text-white text-[14px] font-medium transition-colors duration-200"
            >
              <KarunaRollLabel>{t(UI.nav.becomeVolunteer, lang)}</KarunaRollLabel>
            </Link>
            <Link
              to="/about"
              className="group inline-flex items-center justify-center h-[48px] px-7 rounded-[4px] border border-black/20 hover:bg-[#faecd2] hover:border-[#f1c777] text-[#1f1f1f] text-[14px] font-medium transition-colors duration-200"
            >
              <KarunaRollLabel>{t(UI.nav.knowOurMission, lang)}</KarunaRollLabel>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* SECTION 9: DONATION SECTION (Exact Karuna Deep Ocean #00344e + 3 Tall Frosted Glass Cards with Center Gold Border + INR Quick Pills) */}
      <section className="surface-diagonal-ocean py-[116px] sm:py-[156px] lg:py-[190px] text-white">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.65, ease: KARUNA_EASE }}
            className="text-center max-w-[740px] mx-auto"
          >
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#f1c777]">
              {t(UI.home.donationKicker, lang)}
            </p>
            <h2 className="mt-3 text-[34px] sm:text-[44px] lg:text-[52px] font-bold leading-[1.04] tracking-[-0.02em] text-white">
              {t(UI.home.donationHeading, lang)}
            </h2>
            <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.65] text-white/80">
              {t(UI.home.donationSub, lang)}
            </p>
          </motion.div>

          {/* Exact Karuna 3-Card Tall Glass Row (center gold-bordered highlight, hover lift + rolling count-up) */}
          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[1040px] mx-auto">
            {FEATURED_OCEAN_AMOUNTS.map((tier, idx) => {
              const isSelected = selectedTier === tier.amount;
              return (
                <motion.button
                  key={tier.amount}
                  type="button"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.6, delay: idx * 0.09, ease: KARUNA_EASE }}
                  onClick={() => setSelectedTier(tier.amount)}
                  className={`group text-center rounded-[10px] px-7 py-12 sm:py-14 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 cursor-pointer border backdrop-blur-xs ${
                    isSelected
                      ? 'bg-white/[0.11] border-[#f1c777] shadow-[0_20px_50px_rgba(0,0,0,0.28)]'
                      : 'bg-white/[0.045] border-white/[0.14] hover:bg-white/[0.085] hover:border-[#f1c777]/65'
                  }`}
                >
                  <div className="text-[44px] sm:text-[52px] font-bold leading-none tracking-[-0.03em] text-white tabular-nums">
                    <AnimatedCounter target={tier.amount} prefix="₹" formatIndian />
                  </div>
                  <p className="mt-5 text-[15px] leading-[1.55] text-white/80 max-w-[240px] mx-auto">
                    {t(tier.note, lang)}
                  </p>
                </motion.button>
              );
            })}
          </div>

          {/* Compact selector strip for all 6 suggested Indian Rupee tiers */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
            {SUGGESTED_DONATION_AMOUNTS_INR.map((amt) => {
              const active = selectedTier === amt;
              return (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setSelectedTier(amt)}
                  className={`px-4 py-2 rounded-full text-[13px] font-semibold tabular-nums transition-all duration-200 cursor-pointer border ${
                    active
                      ? 'bg-[#f1c777] text-[#1f1f1f] border-[#f1c777]'
                      : 'bg-white/[0.06] text-white/85 border-white/15 hover:bg-white/[0.14] hover:border-white/35'
                  }`}
                >
                  {formatInr(amt)}
                </button>
              );
            })}
          </div>

          <p className="mt-4 text-center text-[13px] text-white/65">
            {t(UI.home.suggestedNote, lang)}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              to={`/donate-now?amount=${selectedTier}`}
              className="group inline-flex items-center justify-center h-[48px] px-8 rounded-[4px] bg-[#c85a38] hover:bg-[#b04b2c] text-white text-[14px] font-medium transition-colors duration-200"
            >
              <KarunaRollLabel>
                {t(UI.nav.donateNow, lang)} ({formatInr(selectedTier)})
              </KarunaRollLabel>
            </Link>
            <Link
              to="/programs"
              className="group inline-flex items-center justify-center h-[48px] px-8 rounded-[4px] border border-white/45 hover:bg-white hover:text-[#00344e] hover:border-white text-white text-[14px] font-medium transition-all duration-200"
            >
              <KarunaRollLabel>{t(UI.nav.viewPrograms, lang)}</KarunaRollLabel>
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 10: VOLUNTEER / COMMUNITY CTA SECTION */}
      <section className="py-[116px] sm:py-[156px] lg:py-[190px] bg-white">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.72, ease: KARUNA_EASE }}
              className="lg:col-span-6 relative"
            >
              <div className="group relative max-w-[540px]">
                <div className="rounded-[10px] overflow-hidden aspect-[4/4.7] bg-[#ece8e1]">
                  <img
                    src={MEDIA_LIBRARY.womenRehab.src}
                    alt={t(MEDIA_LIBRARY.womenRehab.alt, lang)}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] ${
                      MEDIA_LIBRARY.womenRehab.objectPosition || 'object-top'
                    }`}
                  />
                </div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 18 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.75, delay: 0.16, ease: KARUNA_EASE }}
                  className="hidden sm:block absolute top-1/2 -translate-y-1/2 -right-10 lg:-right-14 w-[195px] h-[195px] lg:w-[238px] lg:h-[238px] rounded-full overflow-hidden border-[8px] border-white shadow-[0_20px_48px_rgba(0,0,0,0.16)] bg-[#e5e5e5]"
                >
                  <img
                    src={MEDIA_LIBRARY.clothingEssentials.src}
                    alt={t(MEDIA_LIBRARY.clothingEssentials.alt, lang)}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale contrast-105 opacity-92 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:grayscale-0 group-hover:scale-105"
                  />
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.65, delay: 0.1, ease: KARUNA_EASE }}
              className="lg:col-span-5 lg:col-start-8"
            >
              <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#c85a38]">
                {t(UI.home.volunteerKicker, lang)}
              </p>
              <h2 className="mt-3 text-[34px] sm:text-[42px] lg:text-[48px] font-bold leading-[1.06] tracking-[-0.025em] text-[#1f1f1f]">
                {t(UI.home.volunteerHeading, lang)}
              </h2>
              <p className="mt-5 text-[15px] sm:text-[16px] leading-[1.7] text-[#3a3a3a]/85">
                {t(UI.home.volunteerBody, lang)}
              </p>
              <div className="mt-8">
                <Link
                  to="/get-involved"
                  className="group inline-flex items-center justify-center h-[48px] px-7 rounded-[4px] bg-[#1f1f1f] hover:bg-[#3a3a3a] text-white text-[14px] font-medium transition-colors duration-200"
                >
                  <KarunaRollLabel>{t(UI.nav.becomeVolunteer, lang)}</KarunaRollLabel>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 11: ARTICLES & AWARENESS (BLOG POSTS — Exact Karuna 437x330 cards + image hover zoom) */}
      <section className="pb-[116px] sm:pb-[150px] lg:pb-[180px] bg-white">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, ease: KARUNA_EASE }}
            className="text-center max-w-[640px] mx-auto"
          >
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#c85a38]">
              {t(UI.home.blogKicker, lang)}
            </p>
            <h2 className="mt-3 text-[34px] sm:text-[44px] lg:text-[52px] font-bold leading-[1.04] tracking-[-0.02em] text-[#1f1f1f]">
              {t(UI.home.blogHeading, lang)}
            </h2>
          </motion.div>

          <div className="mt-12 lg:mt-14 grid grid-cols-1 md:grid-cols-3 gap-7">
            {BLOG_POSTS.map((post, idx) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: KARUNA_EASE }}
                className="group flex flex-col"
              >
                <Link
                  to={`/blog/${post.slug}`}
                  className="relative block rounded-[8px] overflow-hidden aspect-[437/330] bg-[#ece8e1]"
                >
                  <img
                    src={post.media.src}
                    alt={t(post.media.alt, lang)}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07] ${
                      post.media.objectPosition || 'object-center'
                    }`}
                  />
                  <span className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-xs text-[#1f1f1f] text-[11px] font-semibold uppercase tracking-[0.06em] px-3.5 py-1.5 rounded-full shadow-xs transition-transform duration-300 group-hover:-translate-y-0.5">
                    {t(post.categoryLabel, lang)}
                  </span>
                </Link>

                <h3 className="mt-5 text-[20px] sm:text-[21px] font-semibold leading-[1.35] tracking-[-0.015em] text-[#1f1f1f] group-hover:text-[#c85a38] transition-colors duration-200">
                  <Link to={`/blog/${post.slug}`}>{t(post.title, lang)}</Link>
                </h3>
                <p className="mt-2 text-[12px] font-medium uppercase tracking-[0.06em] text-[#3a3a3a]/65">
                  {t(post.date, lang)} · {t(post.readTime, lang)}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 12: INSTAGRAM / SOCIAL MEDIA SECTION */}
      <InstagramStrip />

      {/* FULLSCREEN VIDEO MODAL WITH SOUND & CONTROLS */}
      <AnimatePresence>
        {videoModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: KARUNA_EASE }}
            role="dialog"
            aria-modal="true"
            aria-label={t(SHELTER_STORY_VIDEO.title, lang)}
            onClick={() => setVideoModalOpen(false)}
            className="fixed inset-0 z-50 bg-black/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setVideoModalOpen(false)}
              aria-label={lang === 'hi' ? 'वीडियो बंद करें' : lang === 'mr' ? 'व्हिडिओ बंद करा' : 'Close fullscreen video'}
              className="fixed top-4 right-4 sm:top-6 sm:right-6 z-10 w-11 h-11 rounded-full bg-white/15 hover:bg-[#c85a38] text-white border border-white/25 inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.24, ease: KARUNA_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[440px] h-[84vh] max-h-[820px] rounded-[16px] overflow-hidden bg-black border border-white/15 shadow-[0_28px_80px_rgba(0,0,0,0.6)] flex items-center justify-center"
            >
              <video
                ref={modalVideoRef}
                src={SHELTER_STORY_VIDEO.src}
                controls
                autoPlay
                loop
                playsInline
                aria-label={t(SHELTER_STORY_VIDEO.title, lang)}
                className="w-full h-full object-contain bg-black"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
