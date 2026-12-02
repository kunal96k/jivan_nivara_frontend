import { useEffect } from 'react';
import { useRouter } from '../context/RouterContext';
import { BLOG_POSTS, PROGRAMS, VERIFIED_ORG } from '../data/siteData';
import { t } from '../i18n/types';
import { buildLocalizedPath } from '../utils/ngoLogic';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector(selector) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) el.setAttribute('hreflang', hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function upsertJsonLd(id: string, payload: unknown) {
  let el = document.head.querySelector(`script[data-jsonld="${id}"]`) as HTMLScriptElement | null;
  if (!el) {
    el = document.createElement('script');
    el.type = 'application/ld+json';
    el.setAttribute('data-jsonld', id);
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(payload).replace(/</g, '\\u003c');
}

export function SeoHead() {
  const { basePath, lang, pathname } = useRouter();

  useEffect(() => {
    const origin = window.location.origin;
    const canonicalUrl = `${origin}${pathname}`;
    const enUrl = `${origin}${buildLocalizedPath(basePath, 'en')}`;
    const hiUrl = `${origin}${buildLocalizedPath(basePath, 'hi')}`;
    const mrUrl = `${origin}${buildLocalizedPath(basePath, 'mr')}`;

    let title = 'Janiv Beghar Nivara Kendra Nashik | Shelter & Rehabilitation';
    let description =
      'Janiv Beghar Nivara Kendra in Nashik, Maharashtra supports homeless, abandoned and vulnerable people, especially women, with safe shelter, free meals, clothing, medical assistance and rehabilitation.';
    let breadcrumbName = 'Home';
    let blogArticleJsonLd: Record<string, unknown> | null = null;

    if (basePath === '/') {
      if (lang === 'mr') {
        title = 'जाणीव बेघर निवारा केंद्र नाशिक | सुरक्षित निवारा व पुनर्वसन';
        description =
          'नाशिक, महाराष्ट्रातील जाणीव बेघर निवारा केंद्र बेघर, परित्यक्त व असुरक्षित व्यक्तींना—विशेषतः महिलांना—सुरक्षित निवारा, मोफत जेवण, कपडे, वैद्यकीय मदत आणि पुनर्वसन प्रदान करते.';
      } else if (lang === 'hi') {
        title = 'जाणीव बेघर निवारा केंद्र नाशिक | सुरक्षित आश्रय एवं पुनर्वास';
        description =
          'नाशिक, महाराष्ट्र स्थित जाणीव बेघर निवारा केंद्र बेघर, परित्यक्त और असहाय व्यक्तियों—विशेषकर महिलाओं—को सुरक्षित आश्रय, निःशुल्क भोजन, वस्त्र, चिकित्सा सहायता और पुनर्वास प्रदान करता है।';
      }
    } else if (basePath === '/about') {
      breadcrumbName = 'About';
      title =
        lang === 'mr'
          ? 'आमच्याबद्दल | जाणीव बेघर निवारा केंद्र, नाशिक'
          : lang === 'hi'
            ? 'हमारे बारे में | जाणीव बेघर निवारा केंद्र, नाशिक'
            : 'About Janiv Beghar Nivara Kendra | Women Shelter NGO in Nashik';
    } else if (basePath === '/programs') {
      breadcrumbName = 'Programs';
      title =
        lang === 'mr'
          ? 'आमचे उपक्रम व सेवा | जाणीव बेघर निवारा केंद्र, नाशिक'
          : lang === 'hi'
            ? 'हमारी सेवाएँ एवं कार्यक्रम | जाणीव बेघर निवारा केंद्र, नाशिक'
            : 'Shelter, Food, Medical & Rehabilitation Programs | Nashik NGO';
    } else if (basePath.startsWith('/programs/')) {
      const slug = basePath.replace('/programs/', '');
      const prog = PROGRAMS.find((p) => p.slug === slug);
      if (prog) {
        breadcrumbName = t(prog.title, lang);
        title = `${t(prog.title, lang)} | Janiv Beghar Nivara Kendra Nashik`;
        description = t(prog.shortDescription, lang);
      }
    } else if (basePath === '/donate-now') {
      breadcrumbName = 'Donate Now';
      title =
        lang === 'mr'
          ? 'आता देणगी द्या (UPI) | जाणीव बेघर निवारा केंद्र, नाशिक'
          : lang === 'hi'
            ? 'अभी दान करें (UPI) | जाणीव बेघर निवारा केंद्र, नाशिक'
            : 'Donate to NGO in Nashik (UPI) | Janiv Beghar Nivara Kendra';
      description =
        'Support homeless women shelter, free meals, clothing and medical assistance in Nashik via verified UPI donation at Janiv Beghar Nivara Kendra.';
    } else if (basePath === '/get-involved') {
      breadcrumbName = 'Get Involved';
      title =
        lang === 'mr'
          ? 'स्वयंसेवक व्हा | जाणीव बेघर निवारा केंद्र, नाशिक'
          : lang === 'hi'
            ? 'स्वयंसेवक बनें | जाणीव बेघर निवारा केंद्र, नाशिक'
            : 'Volunteer NGO Nashik | Join Janiv Beghar Nivara Kendra';
    } else if (basePath === '/impact') {
      breadcrumbName = 'Impact';
      title = 'Our Impact & Transparency | Janiv Beghar Nivara Kendra Nashik';
    } else if (basePath === '/stories') {
      breadcrumbName = 'Stories';
      title = 'Stories of Hope & Dignity | Janiv Beghar Nivara Kendra Nashik';
    } else if (basePath === '/blog') {
      breadcrumbName = 'Blog';
      title = 'Community Awareness & Articles | Janiv Beghar Nivara Kendra Nashik';
    } else if (basePath.startsWith('/blog/')) {
      const slug = basePath.replace('/blog/', '');
      const post = BLOG_POSTS.find((b) => b.slug === slug);
      if (post) {
        breadcrumbName = t(post.title, lang);
        title = `${t(post.title, lang)} | Janiv Beghar Nivara Kendra`;
        description = t(post.excerpt, lang);
        blogArticleJsonLd = {
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: t(post.title, lang),
          description: t(post.excerpt, lang),
          inLanguage: lang,
          author: {
            '@type': 'Organization',
            name: VERIFIED_ORG.englishName,
          },
          publisher: {
            '@type': 'NGO',
            name: VERIFIED_ORG.englishName,
          },
          mainEntityOfPage: canonicalUrl,
        };
      }
    } else if (basePath === '/contact') {
      breadcrumbName = 'Contact';
      title = 'Contact Janiv Beghar Nivara Kendra | Amardham Road, Nashik';
      description =
        'Reach Janiv Beghar Nivara Kendra at Amardham Road, Multanpura, Nashik, Maharashtra 422001 or call 093229 63607.';
    } else if (basePath === '/faq') {
      breadcrumbName = 'FAQs';
      title = 'Frequently Asked Questions | Janiv Beghar Nivara Kendra Nashik';
    } else if (basePath === '/admin') {
      breadcrumbName = 'Admin';
      title = 'Admin & Donation Verification | Janiv Beghar Nivara Kendra';
    }

    document.title = title;
    document.documentElement.lang = lang;

    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:locale', lang === 'mr' ? 'mr_IN' : lang === 'hi' ? 'hi_IN' : 'en_IN');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);

    if (basePath === '/admin') {
      upsertMeta('name', 'robots', 'noindex, nofollow');
    } else {
      upsertMeta('name', 'robots', 'index, follow');
    }

    // Optional Google Search Console verification if configured
    const gsc = import.meta.env.VITE_GSC_VERIFICATION;
    if (gsc) {
      upsertMeta('name', 'google-site-verification', String(gsc));
    }

    // Canonical & Multilingual hreflang links
    upsertLink('canonical', canonicalUrl);
    upsertLink('alternate', enUrl, 'en');
    upsertLink('alternate', hiUrl, 'hi');
    upsertLink('alternate', mrUrl, 'mr');
    upsertLink('alternate', enUrl, 'x-default');

    // Organization / NGO Structured Data (only verified details — zero fabricated claims)
    upsertJsonLd('organization', {
      '@context': 'https://schema.org',
      '@type': 'NGO',
      name: VERIFIED_ORG.englishName,
      alternateName: [VERIFIED_ORG.marathiName, VERIFIED_ORG.operatingOrgEnglish, VERIFIED_ORG.operatingOrgDevanagari],
      url: origin,
      telephone: '+91-9322963607',
      sameAs: [VERIFIED_ORG.instagramUrl],
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Amardham Road, Multanpura',
        addressLocality: VERIFIED_ORG.city,
        addressRegion: VERIFIED_ORG.state,
        postalCode: VERIFIED_ORG.postalCode,
        addressCountry: VERIFIED_ORG.country,
      },
      areaServed: {
        '@type': 'State',
        name: 'Maharashtra',
      },
      description:
        'Safe shelter, free meals, clothing, medical assistance, and rehabilitation support for homeless, abandoned, and vulnerable individuals, especially women, in Nashik, Maharashtra.',
    });

    // Breadcrumb Structured Data
    const breadcrumbItems = [
      { '@type': 'ListItem', position: 1, name: 'Home', item: enUrl.replace(basePath, '') || origin },
    ];
    if (basePath !== '/') {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 2,
        name: breadcrumbName,
        item: canonicalUrl,
      });
    }
    upsertJsonLd('breadcrumb', {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbItems,
    });

    const existingBlogLd = document.head.querySelector('script[data-jsonld="blog-article"]');
    if (blogArticleJsonLd) {
      upsertJsonLd('blog-article', blogArticleJsonLd);
    } else if (existingBlogLd) {
      existingBlogLd.remove();
    }
  }, [basePath, lang, pathname]);

  return null;
}
