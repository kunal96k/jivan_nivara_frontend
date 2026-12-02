import { useState } from 'react';
import { Link, useRouter } from '../context/RouterContext';
import { MEDIA_LIBRARY } from '../data/mediaLibrary';
import { BLOG_POSTS } from '../data/siteData';
import { t, type LocalizedText } from '../i18n/types';
import { UI } from '../i18n/uiStrings';
import { filterByCategory } from '../utils/ngoLogic';
import { PageHero } from '../components/PageHero';

const BLOG_CATS: { key: string; label: LocalizedText }[] = [
  { key: 'all', label: { en: 'All', hi: 'सभी', mr: 'सर्व' } },
  { key: 'shelter', label: { en: 'Shelter & Safety', hi: 'आश्रय और सुरक्षा', mr: 'निवारा व सुरक्षितता' } },
  { key: 'health', label: { en: 'Health & Nutrition', hi: 'स्वास्थ्य व पोषण', mr: 'आरोग्य व पोषण' } },
  { key: 'community', label: { en: 'Nashik Community', hi: 'नाशिक समुदाय', mr: 'नाशिक समुदाय' } },
];

export function BlogPage() {
  const { lang } = useRouter();
  const [category, setCategory] = useState('all');
  const posts = filterByCategory(BLOG_POSTS, category);

  return (
    <div className="bg-white text-[#1f1f1f]">
      <PageHero
        kicker={t(UI.home.blogKicker, lang)}
        title={t(UI.home.blogHeading, lang)}
        subtitle={
          lang === 'hi'
            ? 'नाशिक और महाराष्ट्र में बेघर व असहाय महिलाओं के सम्मान, सुरक्षा, पोषण और सामुदायिक सहयोग पर जागरूकता लेख।'
            : lang === 'mr'
              ? 'नाशिक आणि महाराष्ट्रातील बेघर व निराधार महिलांचा सन्मान, सुरक्षितता, पोषण आणि सामाजिक सहभागावरील जनजागृती लेख.'
              : 'Awareness guides and reflections on safe shelter, nutrition, medical support, and citizen participation in Nashik and Maharashtra.'
        }
        image={MEDIA_LIBRARY.clothingEssentials.src}
        imageAlt={t(MEDIA_LIBRARY.clothingEssentials.alt, lang)}
      />

      <section className="py-[88px] lg:py-[128px]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-10 border-b border-black/10">
            <h2 className="text-[26px] sm:text-[30px] font-bold">
              {t(UI.home.blogHeading, lang)} ({posts.length})
            </h2>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter articles">
              {BLOG_CATS.map((cat) => (
                <button
                  key={cat.key}
                  type="button"
                  role="tab"
                  aria-selected={category === cat.key}
                  onClick={() => setCategory(cat.key)}
                  className={`px-4 py-2 text-[14px] font-medium rounded-[4px] transition-colors cursor-pointer ${
                    category === cat.key
                      ? 'bg-[#1f1f1f] text-white'
                      : 'bg-[#f4f4f2] text-[#444444] hover:bg-[#e8e8e4]'
                  }`}
                >
                  {t(cat.label, lang)}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
            {posts.map((post) => (
              <article key={post.slug} className="group flex flex-col">
                <Link
                  to={`/blog/${post.slug}`}
                  className="relative block rounded-[8px] overflow-hidden aspect-[16/11] bg-[#ece8e1]"
                >
                  <img
                    src={post.media.src}
                    alt={t(post.media.alt, lang)}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                      post.media.objectPosition || 'object-center'
                    }`}
                  />
                  <span className="absolute bottom-3.5 left-3.5 bg-white text-[#1f1f1f] text-[11px] font-semibold uppercase tracking-[0.05em] px-3 py-1 rounded-full">
                    {t(post.categoryLabel, lang)}
                  </span>
                </Link>
                <h3 className="mt-4 text-[20px] font-semibold leading-[1.35] group-hover:text-[#c85a38] transition-colors">
                  <Link to={`/blog/${post.slug}`}>{t(post.title, lang)}</Link>
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.65] text-[#555555] flex-1">
                  {t(post.excerpt, lang)}
                </p>
                <div className="mt-3 text-[12px] font-medium uppercase tracking-[0.05em] text-[#666666] flex items-center gap-2">
                  <span>{t(post.date, lang)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{t(post.readTime, lang)}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
