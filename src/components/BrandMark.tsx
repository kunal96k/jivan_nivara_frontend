import { useRouter } from '../context/RouterContext';
import { t } from '../i18n/types';
import { UI } from '../i18n/uiStrings';

const NGO_LOGO_SRC = `${import.meta.env.BASE_URL}assets/aistudio/NGO_LOGO_987de8a4.jpg`;

export function BrandMark({
  className = 'w-9 h-9',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full overflow-hidden shrink-0 bg-[#25368a] ring-1 ring-white/25 shadow-sm ${className}`}
    >
      <img
        src={NGO_LOGO_SRC}
        alt="Janabandhilki Bahuuddeshiya Sevabhavi Sanstha Logo"
        className="w-full h-full object-cover scale-[1.06]"
      />
    </span>
  );
}

export function BrandLogo({
  inverted = false,
  size = 'md',
}: {
  inverted?: boolean;
  size?: 'sm' | 'md' | 'lg';
}) {
  const { lang } = useRouter();
  const isDevanagari = lang === 'hi' || lang === 'mr';
  const shortName = t(UI.brand.shortName, lang);
  const words = shortName.trim().split(/\s+/);
  const hasTwoLines = words.length >= 4;
  const line1 = hasTwoLines ? words.slice(0, 2).join(' ') : shortName;
  const line2 = hasTwoLines ? words.slice(2).join(' ') : '';

  const iconSize =
    size === 'sm'
      ? 'w-8 h-8 sm:w-9 sm:h-9'
      : size === 'lg'
        ? 'w-12 h-12 sm:w-14 sm:h-14'
        : 'w-8 h-8 min-[380px]:w-9 min-[380px]:h-9 sm:w-10 sm:h-10';

  const lineHeight = isDevanagari ? 'leading-[1.36]' : 'leading-[1.24]';

  const textClasses =
    size === 'sm'
      ? `text-[12px] sm:text-[12.5px] font-semibold tracking-[0.005em] ${isDevanagari ? 'leading-[1.34]' : 'leading-[1.24]'} max-w-none flex-1`
      : size === 'lg'
        ? `text-[16px] sm:text-[18px] font-bold tracking-[0.005em] ${isDevanagari ? 'leading-[1.36]' : 'leading-[1.26]'} max-w-[280px]`
        : `text-[10.5px] min-[375px]:text-[11px] min-[480px]:text-[12px] sm:text-[13px] md:text-[13.5px] lg:text-[12.5px] xl:text-[13.5px] font-semibold tracking-[0.008em] ${lineHeight} w-fit`;

  return (
    <span
      className={`font-brand inline-flex items-center gap-2 sm:gap-2.5 w-fit text-left min-w-0 ${
        inverted ? 'text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)]' : 'text-[#1f1f1f]'
      }`}
    >
      <BrandMark className={iconSize} />
      {size === 'md' && hasTwoLines ? (
        <span className={`flex flex-col w-fit ${textClasses}`}>
          <span className="min-[375px]:whitespace-nowrap">{line1}</span>
          <span className="min-[375px]:whitespace-nowrap">{line2}</span>
        </span>
      ) : (
        <span className={`whitespace-normal break-words ${textClasses}`}>
          {shortName}
        </span>
      )}
    </span>
  );
}
