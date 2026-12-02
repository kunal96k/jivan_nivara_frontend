import { ArrowLeft } from 'lucide-react';
import { Link, useRouter } from '../context/RouterContext';
import { useSiteConfig } from '../context/SiteConfigContext';
import { t } from '../i18n/types';
import { UI } from '../i18n/uiStrings';
import { NotFoundPage } from './NotFoundPage';

export function StoryDetailPage({ slug }: { slug: string }) {
  const { lang } = useRouter();
  const { config } = useSiteConfig();
  const story = config.consentedStories.find((s) => s.slug === slug);
  if (!story) return <NotFoundPage />;

  const title = lang === 'hi' ? story.titleHi : lang === 'mr' ? story.titleMr : story.titleEn;
  const summary = lang === 'hi' ? story.summaryHi : lang === 'mr' ? story.summaryMr : story.summaryEn;
  const body = lang === 'hi' ? story.bodyHi : lang === 'mr' ? story.bodyMr : story.bodyEn;

  return (
    <article className="bg-white text-[#1f1f1f] pt-[116px] pb-[110px]">
      <div className="max-w-[840px] mx-auto px-5 sm:px-8">
        <Link
          to="/stories"
          className="inline-flex items-center gap-2 text-[14px] font-medium text-[#555555] hover:text-[#c85a38] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          {t(UI.nav.stories, lang)}
        </Link>

        <div className="mt-7 flex flex-wrap items-center gap-3 text-[13px] text-[#555555]">
          <span className="bg-[#f1c777] text-[#1f1f1f] text-[11px] font-semibold uppercase tracking-[0.06em] px-3.5 py-1 rounded-full">
            {lang === 'hi' ? 'सहमति-सत्यापित' : lang === 'mr' ? 'संमती-पडताळणीकृत' : 'CONSENT VERIFIED'}
          </span>
          <span>{story.publishedDate}</span>
        </div>

        <h1 className="mt-5 text-[34px] sm:text-[46px] font-bold leading-[1.1] tracking-[-0.025em]">
          {title}
        </h1>
        <p className="mt-4 text-[18px] leading-[1.6] text-[#4a4a4a]">{summary}</p>

        <div className="mt-9 space-y-5 text-[17px] leading-[1.82] text-[#333333] whitespace-pre-line">
          {body}
        </div>
      </div>
    </article>
  );
}
