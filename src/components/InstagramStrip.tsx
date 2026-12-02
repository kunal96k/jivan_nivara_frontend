import { Instagram } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { INSTAGRAM_PREVIEW_ITEMS, VERIFIED_ORG } from '../data/siteData';
import { t } from '../i18n/types';
import { UI } from '../i18n/uiStrings';
import { KarunaRollLabel } from './KarunaMotion';

export function InstagramStrip() {
  const { lang } = useRouter();
  const doubled = [...INSTAGRAM_PREVIEW_ITEMS, ...INSTAGRAM_PREVIEW_ITEMS];

  return (
    <section className="bg-[#e0f0ef] py-[64px] lg:py-[84px] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 text-center">
        <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#c85a38]">
          {t(UI.home.instagramKicker, lang)}
        </p>
        <h2 className="mt-2.5 text-[28px] sm:text-[36px] font-bold tracking-[-0.025em] text-[#1f1f1f]">
          {t(UI.home.instagramHeading, lang)}
        </h2>
        <p className="mt-2.5 text-[14px] sm:text-[15px] text-[#3a3a3a]/85 max-w-[600px] mx-auto">
          {t(UI.home.instagramSub, lang)}
        </p>
      </div>

      {/* Karuna Continuous Photo Marquee (323px x 278px, 8px radius, pauses gently on hover) */}
      <div className="mt-10 w-full overflow-hidden">
        <div className="flex w-max gap-5 animate-marquee-slow px-4">
          {doubled.map((item, idx) => (
            <a
              key={`${item.id}-${idx}`}
              href={VERIFIED_ORG.instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Visit ${VERIFIED_ORG.instagramHandle} on Instagram`}
              className="group relative w-[260px] sm:w-[300px] lg:w-[323px] h-[228px] sm:h-[260px] lg:h-[278px] rounded-[8px] overflow-hidden shrink-0 bg-[#cfe3e2]"
            >
              <img
                src={item.media.src}
                alt={t(item.media.alt, lang)}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08] ${
                  item.media.objectPosition || 'object-center'
                }`}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/55 transition-all duration-300 flex flex-col items-center justify-center p-5 text-center opacity-0 group-hover:opacity-100">
                <span className="w-11 h-11 rounded-full bg-white text-[#1f1f1f] inline-flex items-center justify-center mb-3 scale-75 group-hover:scale-100 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]">
                  <Instagram className="w-5 h-5" />
                </span>
                <p className="text-[13px] font-medium text-white translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  {VERIFIED_ORG.instagramHandle}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>

      <div className="mt-9 text-center px-5">
        <a
          href={VERIFIED_ORG.instagramUrl}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-2 px-6 py-3 rounded-[4px] bg-[#1f1f1f] hover:bg-[#3a3a3a] text-white text-[14px] font-medium transition-colors duration-200"
        >
          <Instagram className="w-4 h-4 shrink-0" />
          <KarunaRollLabel>{VERIFIED_ORG.instagramHandle}</KarunaRollLabel>
        </a>
      </div>
    </section>
  );
}
