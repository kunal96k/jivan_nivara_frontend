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

  const iconSize =
    size === 'sm'
      ? 'w-8 h-8'
      : size === 'lg'
        ? 'w-12 h-12 sm:w-14 sm:h-14'
        : 'w-9 h-9 sm:w-10 sm:h-10';

  const textClasses =
    size === 'sm'
      ? 'text-[11.5px] font-semibold leading-[1.18] max-w-[164px]'
      : size === 'lg'
        ? 'text-[16px] sm:text-[18px] font-bold leading-[1.22] max-w-[260px]'
        : 'text-[11px] sm:text-[12.5px] xl:text-[13.5px] font-semibold leading-[1.18] max-w-[146px] sm:max-w-[205px] xl:max-w-[235px]';

  return (
    <span
      className={`inline-flex items-center gap-2 sm:gap-2.5 tracking-[-0.015em] text-left min-w-0 ${
        inverted ? 'text-white' : 'text-[#1f1f1f]'
      }`}
    >
      <BrandMark className={iconSize} />
      <span className={`whitespace-normal break-words ${textClasses}`}>
        {t(UI.brand.shortName, lang)}
      </span>
    </span>
  );
}
