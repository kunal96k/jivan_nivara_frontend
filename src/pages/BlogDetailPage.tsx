import { ArrowLeft } from 'lucide-react';
import { Link, useRouter } from '../context/RouterContext';
import { BLOG_POSTS } from '../data/siteData';
import { t } from '../i18n/types';
import { UI } from '../i18n/uiStrings';
import { NotFoundPage } from './NotFoundPage';

export function BlogDetailPage({ slug }: { slug: string }) {
  const { lang } = useRouter();
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return <NotFoundPage />;

  const related = BLOG_POSTS.filter((p) => p.slug !== slug);

  return (
    <article className="bg-white text-[#1f1f1f] pt-[112px] pb-[110px]">
      <div className="max-w-[840px] mx-auto px-5 sm:px-8">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-[14px] font-medium text-[#555555] hover:text-[#c85a38] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          {t(UI.home.blogHeading, lang)}
        </Link>

        <div className="mt-8 flex flex-wrap items-center gap-2.5 text-[13px] text-[#666666]">
          <span className="font-semibold text-[#c85a38] uppercase tracking-[0.06em]">
            {t(post.categoryLabel, lang)}
          </span>
          <span aria-hidden="true">·</span>
          <span>{t(post.date, lang)}</span>
          <span aria-hidden="true">·</span>
          <span>{t(post.readTime, lang)}</span>
        </div>

        <h1 className="mt-4 text-[32px] sm:text-[44px] font-bold leading-[1.12] tracking-[-0.025em]">
          {t(post.title, lang)}
        </h1>

        <div className="mt-4 text-[14px] text-[#555555]">
          <strong className="text-[#1f1f1f]">{t(post.author, lang)}</strong>
        </div>

        <div className="mt-8 rounded-[10px] overflow-hidden aspect-[16/10] bg-[#ece8e1]">
          <img
            src={post.media.src}
            alt={t(post.media.alt, lang)}
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover ${post.media.objectPosition || 'object-center'}`}
          />
        </div>

        <div className="mt-10 space-y-6 text-[17px] leading-[1.82] text-[#333333]">
          {post.content.map((para, idx) => (
            <p key={idx}>{t(para, lang)}</p>
          ))}
        </div>

        <div className="mt-14 p-7 rounded-[8px] bg-[#00344e] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <h2 className="text-[20px] font-bold">{t(UI.home.donationHeading, lang)}</h2>
            <p className="mt-1 text-[14px] text-white/80">{t(UI.brand.fullName, lang)}</p>
          </div>
          <Link
            to="/donate-now"
            className="px-6 py-3 rounded-[4px] bg-[#c85a38] hover:bg-[#b04b2c] text-white text-[14px] font-semibold whitespace-nowrap self-start sm:self-center"
          >
            {t(UI.nav.donateNow, lang)}
          </Link>
        </div>

        {related.length > 0 && (
          <div className="mt-16 pt-12 border-t border-black/10">
            <h2 className="text-[22px] font-bold">{t(UI.home.blogHeading, lang)}</h2>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {related.map((item) => (
                <Link key={item.slug} to={`/blog/${item.slug}`} className="group block">
                  <div className="rounded-[8px] overflow-hidden aspect-[16/10] bg-[#ece8e1]">
                    <img
                      src={item.media.src}
                      alt={t(item.media.alt, lang)}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#c85a38]">
                    {t(item.categoryLabel, lang)}
                  </p>
                  <h3 className="mt-1 text-[17px] font-semibold leading-[1.35] group-hover:text-[#c85a38] transition-colors">
                    {t(item.title, lang)}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
