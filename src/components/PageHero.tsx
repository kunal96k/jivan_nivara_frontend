import { MEDIA_LIBRARY } from '../data/mediaLibrary';

interface PageHeroProps {
  kicker: string;
  title: string;
  subtitle: string;
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
}

export function PageHero({
  kicker,
  title,
  subtitle,
  image = MEDIA_LIBRARY.heroShelter.src,
  imageAlt = '',
  imagePosition = MEDIA_LIBRARY.heroShelter.objectPosition || 'object-center',
}: PageHeroProps) {
  return (
    <section className="relative min-h-[420px] lg:min-h-[500px] flex items-end overflow-hidden bg-[#1f1f1f]">
      <img
        src={image}
        alt={imageAlt}
        referrerPolicy="no-referrer"
        className={`absolute inset-0 w-full h-full object-cover ${imagePosition}`}
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/86 via-black/56 to-black/48"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-black/66 via-black/32 to-transparent"
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 pt-36 pb-16 lg:pb-20">
        <span className="inline-block bg-[#f1c777] text-[#1f1f1f] text-[12px] font-semibold uppercase tracking-[0.06em] px-4 py-1.5 rounded-full">
          {kicker}
        </span>
        <h1 className="mt-5 text-[36px] sm:text-[50px] lg:text-[64px] font-bold leading-[1.06] tracking-[-0.03em] text-white max-w-[860px]">
          {title}
        </h1>
        <p className="mt-5 text-[16px] lg:text-[18px] leading-[1.6] text-white/88 max-w-[660px]">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
