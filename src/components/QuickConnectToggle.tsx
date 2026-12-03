import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Mail, MessageCircle, Phone, X } from 'lucide-react';
import { Link, useRouter } from '../context/RouterContext';
import { VERIFIED_ORG } from '../data/siteData';
import { t } from '../i18n/types';
import { UI } from '../i18n/uiStrings';
import { KARUNA_EASE } from './KarunaMotion';

export function QuickConnectToggle() {
  const { basePath, lang } = useRouter();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setOpen(false);
  }, [basePath, lang]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const handlePointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [open]);

  if (basePath === '/admin') return null;

  const toggleLabel = t(
    {
      en: open ? 'Close quick connect options' : 'Open WhatsApp or Message options',
      hi: open ? 'संपर्क विकल्प बंद करें' : 'व्हाट्सऐप या संदेश विकल्प खोलें',
      mr: open ? 'संपर्क पर्याय बंद करा' : 'व्हॉट्सॲप किंवा संदेश पर्याय उघडा',
    },
    lang,
  );

  return (
    <div
      ref={containerRef}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end print:hidden"
    >
      <AnimatePresence>
        {open && (
          <motion.div
            id="quick-connect-panel"
            role="dialog"
            aria-label={t(
              {
                en: 'Quick connect options',
                hi: 'त्वरित संपर्क विकल्प',
                mr: 'त्वरित संपर्क पर्याय',
              },
              lang,
            )}
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.24, ease: KARUNA_EASE }}
            className="mb-3 w-[288px] sm:w-[308px] rounded-[12px] overflow-hidden bg-white border border-black/10 shadow-[0_20px_50px_rgba(0,0,0,0.22)]"
          >
            {/* Branded Deep-Ocean Header */}
            <div className="bg-[#00344e] px-4 py-3.5 text-white">
              <p className="font-brand text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#f1c777]">
                {t(
                  {
                    en: 'CONNECT WITH US',
                    hi: 'हमसे जुड़ें',
                    mr: 'आमच्याशी संपर्क साधा',
                  },
                  lang,
                )}
              </p>
              <p className="font-brand mt-0.5 text-[14.5px] font-bold leading-[1.3] text-white">
                {t(UI.brand.fullName, lang)}
              </p>
            </div>

            {/* Action Links: WhatsApp, Message Form, Call Helpline */}
            <div className="p-2.5 space-y-1.5 bg-white">
              <a
                href={VERIFIED_ORG.whatsappHref}
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
                className="group flex items-center gap-3 p-2.5 rounded-[8px] hover:bg-[#e0f0ef]/55 transition-colors duration-150"
              >
                <span className="w-10 h-10 rounded-full bg-[#0f6d66] text-white inline-flex items-center justify-center shrink-0 shadow-xs">
                  <MessageCircle className="w-4.5 h-4.5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-brand text-[14px] font-semibold text-[#1f1f1f] group-hover:text-[#0f6d66] transition-colors">
                    {t(
                      {
                        en: 'Chat on WhatsApp',
                        hi: 'व्हाट्सऐप पर चैट करें',
                        mr: 'व्हॉट्सॲपवर संवाद साधा',
                      },
                      lang,
                    )}
                  </p>
                  <p className="text-[12px] text-[#555555] truncate tabular-nums">
                    {VERIFIED_ORG.phoneDisplay}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#777777] group-hover:text-[#0f6d66] transition-colors shrink-0" />
              </a>

              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="group flex items-center gap-3 p-2.5 rounded-[8px] hover:bg-[#fbf1dc]/70 transition-colors duration-150"
              >
                <span className="w-10 h-10 rounded-full bg-[#c85a38] text-white inline-flex items-center justify-center shrink-0 shadow-xs">
                  <Mail className="w-4.5 h-4.5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-brand text-[14px] font-semibold text-[#1f1f1f] group-hover:text-[#c85a38] transition-colors">
                    {t(
                      {
                        en: 'Send a Message',
                        hi: 'संदेश भेजें',
                        mr: 'संदेश पाठवा',
                      },
                      lang,
                    )}
                  </p>
                  <p className="text-[12px] text-[#555555] truncate">
                    {t(
                      {
                        en: 'Enquiry, donations & volunteering',
                        hi: 'पूछताछ, दान व स्वयंसेवा हेतु',
                        mr: 'चौकशी, देणगी व स्वयंसेवेसाठी',
                      },
                      lang,
                    )}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#777777] group-hover:text-[#c85a38] transition-colors shrink-0" />
              </Link>

              <div className="flex items-start gap-3 p-2.5 rounded-[8px] hover:bg-[#f4f4f2] transition-colors duration-150">
                <span className="w-10 h-10 rounded-full bg-[#1f1f1f] text-[#f1c777] inline-flex items-center justify-center shrink-0 shadow-xs mt-0.5">
                  <Phone className="w-4.5 h-4.5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-brand text-[14px] font-semibold text-[#1f1f1f]">
                    {t(
                      {
                        en: 'Call Helpline',
                        hi: 'सीधे कॉल करें',
                        mr: 'थेट कॉल करा',
                      },
                      lang,
                    )}
                  </p>
                  <div className="mt-1 space-y-1">
                    {VERIFIED_ORG.phoneContacts.map((phone) => (
                      <a
                        key={phone.telHref}
                        href={phone.telHref}
                        onClick={() => setOpen(false)}
                        className="group flex items-center justify-between text-[12.5px] font-medium text-[#444444] hover:text-[#c85a38] tabular-nums transition-colors"
                      >
                        <span>{phone.display}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#777777] group-hover:text-[#c85a38] transition-colors shrink-0" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Bottom-Right Toggle Button */}
      <button
        type="button"
        aria-label={toggleLabel}
        aria-expanded={open}
        aria-controls="quick-connect-panel"
        onClick={() => setOpen((prev) => !prev)}
        className={`group relative w-[52px] h-[52px] sm:w-[56px] sm:h-[56px] rounded-full inline-flex items-center justify-center transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] shadow-[0_14px_32px_rgba(0,0,0,0.24)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#c85a38] ${
          open
            ? 'bg-[#1f1f1f] text-white ring-2 ring-white/25 hover:bg-[#333333]'
            : 'bg-[#00344e] text-white ring-2 ring-[#f1c777]/80 hover:bg-[#164963] hover:scale-105 active:scale-95'
        }`}
      >
        {open ? (
          <X className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={2} />
        ) : (
          <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={2} />
        )}
        {!open && (
          <span
            className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-[#f1c777] ring-2 ring-white"
            aria-hidden="true"
          />
        )}
      </button>
    </div>
  );
}
