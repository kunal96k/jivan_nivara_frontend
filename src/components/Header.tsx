import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { Link, useRouter } from '../context/RouterContext';
import { PROGRAMS } from '../data/siteData';
import { SUPPORTED_LANGUAGES, t, type LangCode } from '../i18n/types';
import { UI } from '../i18n/uiStrings';
import { BrandLogo } from './BrandMark';
import { KARUNA_EASE, KarunaRollLabel } from './KarunaMotion';

export function Header() {
  const { basePath, lang, setLang } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [programsOpen, setProgramsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProgramsOpen, setMobileProgramsOpen] = useState(false);
  const dropdownTimerRef = useRef<number | null>(null);

  const hasDarkHero =
    basePath === '/' ||
    basePath === '/about' ||
    basePath === '/programs' ||
    basePath.startsWith('/programs/') ||
    basePath === '/impact' ||
    basePath === '/stories' ||
    basePath === '/donate-now' ||
    basePath === '/donate' ||
    basePath === '/get-involved' ||
    basePath === '/blog' ||
    basePath === '/contact' ||
    basePath === '/faq';

  const isLightHeader = scrolled || !hasDarkHero;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMobileProgramsOpen(false);
    setProgramsOpen(false);
  }, [basePath, lang]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [mobileOpen]);

  const openDropdown = () => {
    if (dropdownTimerRef.current) {
      window.clearTimeout(dropdownTimerRef.current);
      dropdownTimerRef.current = null;
    }
    setProgramsOpen(true);
  };

  const closeDropdownDelayed = () => {
    dropdownTimerRef.current = window.setTimeout(() => {
      setProgramsOpen(false);
    }, 150);
  };

  const navLinkClass = (active: boolean) =>
    `karuna-nav-link font-brand text-[13px] xl:text-[14px] 2xl:text-[14.5px] font-medium tracking-[-0.01em] transition-colors duration-200 whitespace-nowrap shrink-0 ${
      isLightHeader
        ? active
          ? 'text-[#1f1f1f] font-semibold'
          : 'text-[#1f1f1f]/75 hover:text-[#1f1f1f]'
        : active
          ? 'text-[#f1c777] font-semibold'
          : 'text-white/88 hover:text-white'
    }`;

  const renderLanguageSelector = (variant: 'header' | 'compact' | 'drawer' = 'header') => {
    const isDark = variant === 'drawer' || !isLightHeader;
    return (
      <div
        role="group"
        aria-label="Language selector"
        className={`font-brand inline-flex items-center rounded-[5px] border font-semibold shrink-0 overflow-hidden ${
          isDark
            ? 'border-white/30 bg-black/25 text-white backdrop-blur-xs'
            : 'border-black/15 bg-black/[0.03] text-[#1f1f1f]'
        }`}
      >
        {SUPPORTED_LANGUAGES.map((item, idx) => {
          const isActive = lang === item.code;
          return (
            <button
              key={item.code}
              type="button"
              onClick={() => setLang(item.code as LangCode)}
              aria-pressed={isActive}
              lang={item.code}
              className={`${
                variant === 'compact'
                  ? 'px-1.5 min-[380px]:px-2 py-1 text-[10.5px] min-[380px]:text-[11px]'
                  : variant === 'drawer'
                    ? 'px-3.5 py-1.5 text-[12.5px]'
                    : 'px-2 xl:px-2.5 py-1.5 text-[11.5px] xl:text-[12px]'
              } transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                idx > 0 ? (isDark ? 'border-l border-white/25' : 'border-l border-black/15') : ''
              } ${
                isActive
                  ? isDark
                    ? 'bg-[#f1c777] text-[#1f1f1f] font-semibold'
                    : 'bg-[#1f1f1f] text-white'
                  : isDark
                    ? 'text-white/80 hover:text-white'
                    : 'text-[#444444] hover:text-[#1f1f1f]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    );
  };

  const mobileLinks = [
    { label: t(UI.nav.home, lang), to: '/', active: basePath === '/' },
    { label: t(UI.nav.about, lang), to: '/about', active: basePath === '/about' },
    {
      label: t(UI.nav.programs, lang),
      to: '/programs',
      active: basePath === '/programs' || basePath.startsWith('/programs/'),
      isPrograms: true,
    },
    { label: t(UI.nav.impact, lang), to: '/impact', active: basePath === '/impact' },
    {
      label: t(UI.nav.stories, lang),
      to: '/stories',
      active: basePath === '/stories' || basePath.startsWith('/stories/'),
    },
    { label: t(UI.nav.getInvolved, lang), to: '/get-involved', active: basePath === '/get-involved' },
    {
      label: t(UI.nav.blog, lang),
      to: '/blog',
      active: basePath === '/blog' || basePath.startsWith('/blog/'),
    },
    { label: t(UI.nav.contact, lang), to: '/contact', active: basePath === '/contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isLightHeader
            ? 'bg-white/95 backdrop-blur-md border-b border-black/[0.08] shadow-[0_1px_12px_rgba(0,0,0,0.04)]'
            : 'bg-transparent border-b-0 shadow-none'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-7 xl:px-10 h-[68px] sm:h-[76px] lg:h-[82px] flex items-center justify-between gap-2 sm:gap-4 lg:gap-4 xl:gap-6">
          {/* Zone 1: Circular Official NGO Logo + Wrapped Organization Name */}
          <Link
            to="/"
            aria-label={t(UI.brand.operatingOrg, lang)}
            className={`w-fit max-w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c85a38] rounded-full min-w-0 shrink inline-flex items-center pl-1.5 pr-3.5 sm:pr-4 py-1 border transition-all duration-300 ${
              isLightHeader
                ? 'bg-transparent border-transparent hover:opacity-90'
                : 'bg-[#111111]/45 backdrop-blur-md border-white/20 shadow-[0_8px_24px_rgba(0,0,0,0.22)] hover:bg-[#111111]/60 hover:border-white/35'
            }`}
          >
            <BrandLogo inverted={!isLightHeader} />
          </Link>

          {/* Zone 2: Center Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-4 xl:gap-7 2xl:gap-8 shrink-0"
          >
            <Link to="/" data-active={basePath === '/'} className={navLinkClass(basePath === '/')}>
              {t(UI.nav.home, lang)}
            </Link>
            <Link
              to="/about"
              data-active={basePath === '/about'}
              className={navLinkClass(basePath === '/about')}
            >
              {t(UI.nav.about, lang)}
            </Link>

            {/* Programs Dropdown with smooth Framer-style popover */}
            <div
              className="relative"
              onMouseEnter={openDropdown}
              onMouseLeave={closeDropdownDelayed}
            >
              <div className="inline-flex items-center gap-1">
                <Link
                  to="/programs"
                  data-active={basePath === '/programs' || basePath.startsWith('/programs/')}
                  className={navLinkClass(
                    basePath === '/programs' || basePath.startsWith('/programs/'),
                  )}
                >
                  {t(UI.nav.programs, lang)}
                </Link>
                <button
                  type="button"
                  aria-label="Toggle Programs menu"
                  aria-expanded={programsOpen}
                  onClick={() => setProgramsOpen((prev) => !prev)}
                  className={`p-1 -mr-1 rounded transition-colors cursor-pointer ${
                    isLightHeader
                      ? 'text-[#1f1f1f]/75 hover:text-[#1f1f1f]'
                      : 'text-white/85 hover:text-white'
                  }`}
                >
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      programsOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>

              <AnimatePresence>
                {programsOpen && (
                  <motion.div
                    role="menu"
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.2, ease: KARUNA_EASE }}
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[272px]"
                  >
                    <div className="bg-white rounded-[8px] shadow-[0_18px_48px_rgba(0,0,0,0.16)] border border-black/[0.06] py-3 px-2">
                      {PROGRAMS.map((program) => {
                        const isActive = basePath === `/programs/${program.slug}`;
                        return (
                          <Link
                            key={program.slug}
                            to={`/programs/${program.slug}`}
                            role="menuitem"
                            className={`block px-4 py-2.5 rounded-[4px] text-[14px] font-medium transition-all duration-150 ${
                              isActive
                                ? 'bg-[#faecd2] text-[#1f1f1f]'
                                : 'text-[#1f1f1f]/85 hover:bg-[#f6f6f6] hover:text-[#c85a38] hover:translate-x-0.5'
                            }`}
                          >
                            {t(program.title, lang)}
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              to="/impact"
              data-active={basePath === '/impact'}
              className={navLinkClass(basePath === '/impact')}
            >
              {t(UI.nav.impact, lang)}
            </Link>
            <Link
              to="/stories"
              data-active={basePath === '/stories' || basePath.startsWith('/stories/')}
              className={navLinkClass(basePath === '/stories' || basePath.startsWith('/stories/'))}
            >
              {t(UI.nav.stories, lang)}
            </Link>
            <Link
              to="/contact"
              data-active={basePath === '/contact'}
              className={navLinkClass(basePath === '/contact')}
            >
              {t(UI.nav.contact, lang)}
            </Link>
          </nav>

          {/* Zone 3: Language Switcher + Karuna Donate CTA + Mobile Hamburger */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <div className="sm:hidden">{renderLanguageSelector('compact')}</div>
            <div className="hidden sm:block">{renderLanguageSelector('header')}</div>

            <Link
              to="/donate-now"
              className={`font-brand group hidden lg:inline-flex items-center justify-center min-w-[114px] xl:min-w-[138px] h-[42px] xl:h-[46px] px-4 xl:px-6 text-[13px] xl:text-[14px] font-semibold tracking-[-0.01em] rounded-[4px] border transition-all duration-200 whitespace-nowrap shrink-0 ${
                isLightHeader
                  ? 'border-[#1f1f1f]/80 text-[#1f1f1f] hover:bg-[#1f1f1f] hover:text-white'
                  : 'border-white/80 text-white bg-black/15 backdrop-blur-xs hover:bg-white hover:text-[#1f1f1f]'
              }`}
            >
              <KarunaRollLabel>{t(UI.nav.donateNow, lang)}</KarunaRollLabel>
            </Link>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className={`lg:hidden inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-[4px] transition-colors cursor-pointer shrink-0 ${
                isLightHeader ? 'text-[#1f1f1f] hover:bg-black/5' : 'text-white hover:bg-white/10'
              }`}
            >
              <Menu className="w-6 h-6" strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </header>

      {/* Karuna AS-IS Mobile Slide-In Dark Left Drawer Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile navigation">
            {/* Dim Backdrop Scrim (leaves Karuna's signature vertical page peek on the right) */}
            <motion.button
              type="button"
              aria-label="Close navigation backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28, ease: KARUNA_EASE }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 w-full h-full bg-black/45 backdrop-blur-[2px] cursor-default"
            />

            {/* Dark #1f1f1f Slide-In Panel from Left */}
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.38, ease: KARUNA_EASE }}
              className="relative z-10 h-full w-[86%] max-w-[340px] bg-[#1f1f1f] text-white shadow-[12px_0_48px_rgba(0,0,0,0.45)] flex flex-col"
            >
              {/* Top Brand & Close Bar */}
              <div className="flex items-center justify-between gap-3 px-5 pt-5 pb-4 border-b border-white/[0.08] shrink-0">
                <Link to="/" className="min-w-0 flex-1" aria-label={t(UI.brand.operatingOrg, lang)}>
                  <BrandLogo inverted size="sm" />
                </Link>
                <button
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full text-white/90 hover:text-white hover:bg-white/10 transition-all duration-200 cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" strokeWidth={1.75} />
                </button>
              </div>

              {/* Centered Vertical Navigation Stack (Exact Karuna mobile layout + smooth stagger) */}
              <nav
                aria-label="Mobile navigation"
                className="flex-1 overflow-y-auto px-6 pb-8 pt-2 flex flex-col"
              >
                <div className="my-auto w-full flex flex-col items-center gap-1">
                  {mobileLinks.map((item, idx) => {
                    if (item.isPrograms) {
                      return (
                        <motion.div
                          key={item.to}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.32, delay: 0.06 + idx * 0.035, ease: KARUNA_EASE }}
                          className="w-full flex flex-col items-center"
                        >
                          <div className="relative inline-flex items-center justify-center">
                            <Link
                              to={item.to}
                              className={`font-brand py-3 px-4 text-[17px] sm:text-[18px] leading-[1.3] tracking-[-0.015em] transition-colors ${
                                item.active
                                  ? 'text-[#f1c777] font-semibold'
                                  : 'text-white/90 hover:text-white font-medium'
                              }`}
                            >
                              {item.label}
                            </Link>
                            <button
                              type="button"
                              aria-label="Toggle programs submenu"
                              aria-expanded={mobileProgramsOpen}
                              onClick={() => setMobileProgramsOpen((prev) => !prev)}
                              className="absolute left-full -ml-1.5 p-2 text-white/75 hover:text-white transition-colors cursor-pointer"
                            >
                              <ChevronDown
                                className={`w-4 h-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                                  mobileProgramsOpen ? 'rotate-180 text-[#f1c777]' : ''
                                }`}
                              />
                            </button>
                          </div>

                          <AnimatePresence initial={false}>
                            {mobileProgramsOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.28, ease: KARUNA_EASE }}
                                className="overflow-hidden w-full"
                              >
                                <div className="mt-1 mb-3 py-2 px-3 rounded-[6px] bg-white/[0.05] border border-white/[0.08] flex flex-col items-center gap-1">
                                  {PROGRAMS.map((program) => {
                                    const isProgActive = basePath === `/programs/${program.slug}`;
                                    return (
                                      <Link
                                        key={program.slug}
                                        to={`/programs/${program.slug}`}
                                        className={`w-full text-center py-2 px-3 rounded-[4px] text-[14px] transition-colors ${
                                          isProgActive
                                            ? 'text-[#f1c777] font-medium bg-white/[0.06]'
                                            : 'text-white/75 hover:text-white hover:bg-white/[0.05]'
                                        }`}
                                      >
                                        {t(program.title, lang)}
                                      </Link>
                                    );
                                  })}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.div>
                      );
                    }

                    return (
                      <motion.div
                        key={item.to}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.32, delay: 0.06 + idx * 0.035, ease: KARUNA_EASE }}
                        className="w-full text-center"
                      >
                        <Link
                          to={item.to}
                          className={`font-brand inline-block py-3 px-4 text-[17px] sm:text-[18px] leading-[1.3] tracking-[-0.015em] transition-colors ${
                            item.active
                              ? 'text-[#f1c777] font-semibold'
                              : 'text-white/90 hover:text-white font-medium'
                          }`}
                        >
                          {item.label}
                        </Link>
                      </motion.div>
                    );
                  })}

                  {/* Karuna Outlined White Donate Now CTA */}
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.35, delay: 0.36, ease: KARUNA_EASE }}
                    className="mt-6"
                  >
                    <Link
                      to="/donate-now"
                      className="group inline-flex items-center justify-center min-w-[164px] h-[46px] px-7 rounded-[4px] border border-white/80 text-white text-[15px] font-medium hover:bg-white hover:text-[#1f1f1f] transition-colors duration-200"
                    >
                      <KarunaRollLabel>{t(UI.nav.donateNow, lang)}</KarunaRollLabel>
                    </Link>
                  </motion.div>

                  {/* Language Switcher cleanly anchored inside drawer */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, delay: 0.42, ease: KARUNA_EASE }}
                    className="mt-7 pt-5 border-t border-white/[0.1] w-full flex justify-center"
                  >
                    {renderLanguageSelector('drawer')}
                  </motion.div>
                </div>
              </nav>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
