import { useRouter } from '../context/RouterContext';
import { t } from '../i18n/types';
import { UI } from '../i18n/uiStrings';

const NGO_LOGO_SRC = '/assets/aistudio/NGO_LOGO_987de8a4.jpg';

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

  const iconSize =
    size === 'sm'
      ? 'w-8 h-8 sm:w-9 sm:h-9'
      : size === 'lg'
        ? 'w-12 h-12 sm:w-14 sm:h-14'
        : 'w-8 h-8 min-[380px]:w-9 min-[380px]:h-9 sm:w-10 sm:h-10 xl:w-11 xl:h-11';

  const lineHeight = isDevanagari ? 'leading-[1.32]' : 'leading-[1.18]';

  const textClasses =
    size === 'sm'
      ? `text-[12px] sm:text-[12.5px] font-bold ${isDevanagari ? 'leading-[1.32]' : 'leading-[1.22]'} max-w-none flex-1`
      : size === 'lg'
        ? `text-[16px] sm:text-[18px] font-bold ${isDevanagari ? 'leading-[1.34]' : 'leading-[1.24]'} max-w-[280px]`
        : `text-[10.5px] min-[380px]:text-[11.5px] min-[480px]:text-[12.5px] sm:text-[13.5px] md:text-[14.5px] lg:text-[12.5px] xl:text-[13.5px] 2xl:text-[14.5px] font-bold ${lineHeight} max-w-[162px] min-[380px]:max-w-[195px] min-[480px]:max-w-[250px] sm:max-w-[340px] md:max-w-[440px] lg:max-w-[215px] xl:max-w-[245px] 2xl:max-w-[280px]`;

  return (
    <span
      className={`font-brand inline-flex items-center gap-2 sm:gap-2.5 lg:gap-3 tracking-[-0.02em] text-left min-w-0 ${
        inverted ? 'text-white' : 'text-[#1f1f1f]'
      }`}
    >
      <BrandMark className={iconSize} />
      <span className={`whitespace-normal break-words [text-wrap:balance] ${textClasses}`}>
        {t(UI.brand.shortName, lang)}
      </span>
    </span>
  );
}
