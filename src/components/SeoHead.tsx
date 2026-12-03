import { useEffect } from 'react';
import { useRouter } from '../context/RouterContext';
import { useSiteConfig } from '../context/SiteConfigContext';
import { BLOG_POSTS, LEGAL_DOCS, PROGRAMS, VERIFIED_ORG } from '../data/siteData';
import { t, type LocalizedText } from '../i18n/types';
import { UI } from '../i18n/uiStrings';
import { buildLocalizedPath, withBasePath } from '../utils/ngoLogic';

const APP_BASE_URL = typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env.BASE_URL : '/';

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

const DEFAULT_SEO_DESC: LocalizedText = {
  en: 'Janiv Beghar Nivara Kendra supports homeless, abandoned and vulnerable people, especially women, with safe shelter, free meals, clothing, medical assistance and rehabilitation.',
  hi: 'जाणीव बेघर निवारा केंद्र बेघर, परित्यक्त और असहाय व्यक्तियों—विशेषकर महिलाओं—को सुरक्षित आश्रय, निःशुल्क भोजन, वस्त्र, चिकित्सा सहायता और पुनर्वास प्रदान करता है।',
  mr: 'जाणीव बेघर निवारा केंद्र बेघर, परित्यक्त व असुरक्षित व्यक्तींना—विशेषतः महिलांना—सुरक्षित निवारा, मोफत जेवण, कपडे, वैद्यकीय मदत आणि पुनर्वसन प्रदान करते.',
};

const SEO_KEYWORDS: LocalizedText = {
  en: 'Janiv Beghar Nivara Kendra, Janabandhilki Bahuuddeshiya Sevabhavi Sanstha, women shelter home, homeless shelter, women rehabilitation NGO, free meals and medical care, UPI donation',
  hi: 'जाणीव बेघर निवारा केंद्र, जनबांधिलकी बहुउद्देशीय सेवाभावी संस्था, महिला आश्रय गृह, बेघर आश्रय, निःशुल्क भोजन, चिकित्सा सहायता, महिला पुनर्वास, यूपीआई दान',
  mr: 'जाणीव बेघर निवारा केंद्र, जनबांधिलकी बहुउद्देशीय सेवाभावी संस्था, महिला निवारा केंद्र, बेघर निवारा, मोफत जेवण, वैद्यकीय मदत, महिला पुनर्वसन, यूपीआय देणगी',
};

export function SeoHead() {
  const { basePath, lang, pathname } = useRouter();
  const { config } = useSiteConfig();

  useEffect(() => {
    const origin = window.location.origin;
    const siteRootUrl = `${origin}${withBasePath('/', APP_BASE_URL)}`;
    const canonicalUrl = `${origin}${withBasePath(pathname, APP_BASE_URL)}`;
    const enUrl = `${origin}${withBasePath(buildLocalizedPath(basePath, 'en'), APP_BASE_URL)}`;
    const hiUrl = `${origin}${withBasePath(buildLocalizedPath(basePath, 'hi'), APP_BASE_URL)}`;
    const mrUrl = `${origin}${withBasePath(buildLocalizedPath(basePath, 'mr'), APP_BASE_URL)}`;

    const brandName = t(UI.brand.fullName, lang);
    let title = t(
      {
        en: 'Janiv Beghar Nivara Kendra | Shelter & Rehabilitation',
        hi: 'जाणीव बेघर निवारा केंद्र | सुरक्षित आश्रय एवं पुनर्वास',
        mr: 'जाणीव बेघर निवारा केंद्र | सुरक्षित निवारा व पुनर्वसन',
      },
      lang,
    );
    let description = t(DEFAULT_SEO_DESC, lang);
    let breadcrumbName = t(UI.nav.home, lang);
    let blogArticleJsonLd: Record<string, unknown> | null = null;

    if (basePath === '/about') {
      breadcrumbName = t(UI.nav.about, lang);
      title = t(
        {
          en: 'About Janiv Beghar Nivara Kendra | Women Shelter & Care',
          hi: 'हमारे बारे में | जाणीव बेघर निवारा केंद्र',
          mr: 'आमच्याबद्दल | जाणीव बेघर निवारा केंद्र',
        },
        lang,
      );
      description = t(
        {
          en: 'Learn about the motive, purpose, and four-point care agenda of Janiv Beghar Nivara Kendra (operated by Janabandhilki Bahuuddeshiya Sevabhavi Sanstha) in supporting homeless women and vulnerable individuals.',
          hi: 'जनबांधिलकी बहुउद्देशीय सेवाभावी संस्था द्वारा संचालित जाणीव बेघर निवारा केंद्र के उद्देश्य, संकल्प और बेघर महिलाओं व असहाय लोगों के सम्मानजनक पुनर्वास की कार्ययोजना जानें।',
          mr: 'जनबांधिलकी बहुउद्देशीय सेवाभावी संस्था संचलित जाणीव बेघर निवारा केंद्राचा हेतू, उद्देश आणि बेघर महिला व निराधार व्यक्तींच्या पुनर्वसनाचा ४-कलमी अजेंडा जाणून घ्या.',
        },
        lang,
      );
    } else if (basePath === '/programs') {
      breadcrumbName = t(UI.nav.programs, lang);
      title = t(
        {
          en: 'Shelter, Food, Medical & Rehabilitation Programs | Janiv Beghar Nivara Kendra',
          hi: 'हमारी सेवाएँ एवं कार्यक्रम | जाणीव बेघर निवारा केंद्र',
          mr: 'आमचे उपक्रम व सेवा | जाणीव बेघर निवारा केंद्र',
        },
        lang,
      );
      description = t(
        {
          en: 'Explore seven support programs covering safe shelter, nutritious meals, clothing, medical assistance, women rehabilitation, family reunification, and independent living.',
          hi: 'सुरक्षित आश्रय, पौष्टिक भोजन, वस्त्र, चिकित्सा सहायता, महिला पुनर्वास, परिवार पुनर्मिलन और आत्मनिर्भर जीवन सहित सात प्रमुख सहायता कार्यक्रमों की जानकारी देखें।',
          mr: 'सुरक्षित निवारा, पौष्टिक भोजन, कपडे, वैद्यकीय मदत, महिला पुनर्वसन, कौटुंबिक पुनर्मिलन आणि स्वावलंबी जीवन या सात मुख्य उपक्रमांची माहिती पहा.',
        },
        lang,
      );
    } else if (basePath.startsWith('/programs/')) {
      const slug = basePath.replace('/programs/', '');
      const prog = PROGRAMS.find((p) => p.slug === slug);
      if (prog) {
        breadcrumbName = t(prog.title, lang);
        title = `${t(prog.title, lang)} | ${brandName}`;
        description = t(prog.shortDescription, lang);
      }
    } else if (basePath === '/donate-now' || basePath === '/donate') {
      breadcrumbName = t(UI.nav.donateNow, lang);
      title = t(
        {
          en: 'Donate via UPI | Janiv Beghar Nivara Kendra',
          hi: 'अभी दान करें (UPI) | जाणीव बेघर निवारा केंद्र',
          mr: 'आता देणगी द्या (UPI) | जाणीव बेघर निवारा केंद्र',
        },
        lang,
      );
      description = t(
        {
          en: 'Support homeless women shelter, free meals, clothing and medical assistance via verified UPI donation at Janiv Beghar Nivara Kendra.',
          hi: 'जाणीव बेघर निवारा केंद्र में सत्यापित यूपीआई दान के माध्यम से बेघर महिलाओं के आश्रय, निःशुल्क भोजन, वस्त्र और चिकित्सा सहायता में योगदान दें।',
          mr: 'जाणीव बेघर निवारा केंद्रात पडताळणीकृत यूपीआय देणगीद्वारे बेघर महिलांचा निवारा, मोफत जेवण, कपडे आणि वैद्यकीय मदतीसाठी हातभार लावा.',
        },
        lang,
      );
    } else if (basePath === '/get-involved') {
      breadcrumbName = t(UI.nav.getInvolved, lang);
      title = t(
        {
          en: 'Volunteer With Us | Join Janiv Beghar Nivara Kendra',
          hi: 'स्वयंसेवक बनें | जाणीव बेघर निवारा केंद्र',
          mr: 'स्वयंसेवक व्हा | जाणीव बेघर निवारा केंद्र',
        },
        lang,
      );
      description = t(
        {
          en: 'Join Janiv Beghar Nivara Kendra as a volunteer for food distribution, clothing collection, medical coordination, awareness campaigns, or shelter support.',
          hi: 'भोजन वितरण, वस्त्र संग्रह, चिकित्सा समन्वय, जागरूकता अभियान या आश्रय सहायता के लिए जाणीव बेघर निवारा केंद्र में स्वयंसेवक के रूप में जुड़ें।',
          mr: 'अन्न वितरण, वस्त्र संकलन, वैद्यकीय समन्वय, जनजागृती मोहीम किंवा निवारा मदतीसाठी जाणीव बेघर निवारा केंद्रात स्वयंसेवक म्हणून सहभागी व्हा.',
        },
        lang,
      );
    } else if (basePath === '/impact') {
      breadcrumbName = t(UI.nav.impact, lang);
      title = t(
        {
          en: 'Our Impact & Transparency | Janiv Beghar Nivara Kendra',
          hi: 'हमारा प्रभाव एवं पारदर्शिता | जाणीव बेघर निवारा केंद्र',
          mr: 'आमचा प्रभाव व पारदर्शकता | जाणीव बेघर निवारा केंद्र',
        },
        lang,
      );
      description = t(
        {
          en: 'See how Janiv Beghar Nivara Kendra translates community support into safe shelter, daily nutritious meals, medical aid, and dignified rehabilitation.',
          hi: 'जानिए जाणीव बेघर निवारा केंद्र किस प्रकार जनसहयोग को सुरक्षित आश्रय, दैनिक भोजन, चिकित्सा सहायता और सम्मानजनक पुनर्वास में बदलता है।',
          mr: 'जाणीव बेघर निवारा केंद्र नागरिकांचे सहकार्य सुरक्षित निवारा, दैनंदिन जेवण, वैद्यकीय मदत आणि सन्मानजनक पुनर्वसनामध्ये कसे रूपांतरित करते ते पहा.',
        },
        lang,
      );
    } else if (basePath === '/stories') {
      breadcrumbName = t(UI.nav.stories, lang);
      title = t(
        {
          en: 'Stories of Hope, Shelter & Recovery | Janiv Beghar Nivara Kendra',
          hi: 'आशा, आश्रय और पुनर्वास की कहानियाँ | जाणीव बेघर निवारा केंद्र',
          mr: 'आशा, निवारा आणि पुनर्वसनाच्या कथा | जाणीव बेघर निवारा केंद्र',
        },
        lang,
      );
      description = t(UI.home.storiesIntro, lang);
    } else if (basePath.startsWith('/stories/')) {
      const slug = basePath.replace('/stories/', '');
      const story = config.consentedStories.find((s) => s.slug === slug);
      if (story) {
        const storyTitle = lang === 'hi' ? story.titleHi : lang === 'mr' ? story.titleMr : story.titleEn;
        const storySummary = lang === 'hi' ? story.summaryHi : lang === 'mr' ? story.summaryMr : story.summaryEn;
        breadcrumbName = storyTitle;
        title = `${storyTitle} | ${brandName}`;
        description = storySummary;
      }
    } else if (basePath === '/blog') {
      breadcrumbName = t(UI.nav.blog, lang);
      title = t(
        {
          en: 'Community Awareness & Articles | Janiv Beghar Nivara Kendra',
          hi: 'सामुदायिक जागरूकता एवं लेख | जाणीव बेघर निवारा केंद्र',
          mr: 'जनजागृती व माहितीपूर्ण लेख | जाणीव बेघर निवारा केंद्र',
        },
        lang,
      );
      description = t(
        {
          en: 'Awareness guides and articles on safe shelter, nutrition, healthcare recovery, and supporting homeless women with dignity.',
          hi: 'सुरक्षित आश्रय, पोषण, स्वास्थ्य सुधार और बेघर महिलाओं के सम्मानजनक सहयोग पर जागरूकता मार्गदर्शिकाएँ एवं लेख।',
          mr: 'सुरक्षित निवारा, पोषण, आरोग्य सुधारणा आणि बेघर महिलांना सन्मानाने मदत करण्यावरील जनजागृतीपर लेख.',
        },
        lang,
      );
    } else if (basePath.startsWith('/blog/')) {
      const slug = basePath.replace('/blog/', '');
      const post = BLOG_POSTS.find((b) => b.slug === slug);
      if (post) {
        breadcrumbName = t(post.title, lang);
        title = `${t(post.title, lang)} | ${brandName}`;
        description = t(post.excerpt, lang);
        blogArticleJsonLd = {
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: t(post.title, lang),
          description: t(post.excerpt, lang),
          inLanguage: lang,
          author: {
            '@type': 'Organization',
            name: brandName,
          },
          publisher: {
            '@type': 'NGO',
            name: brandName,
          },
          mainEntityOfPage: canonicalUrl,
        };
      }
    } else if (basePath === '/contact') {
      breadcrumbName = t(UI.nav.contact, lang);
      title = t(
        {
          en: 'Contact Janiv Beghar Nivara Kendra',
          hi: 'संपर्क करें | जाणीव बेघर निवारा केंद्र',
          mr: 'संपर्क साधा | जाणीव बेघर निवारा केंद्र',
        },
        lang,
      );
      description = t(
        {
          en: `Reach ${brandName} at ${VERIFIED_ORG.fullAddress} or call ${VERIFIED_ORG.phonesDisplayJoined}.`,
          hi: `${brandName} से ${VERIFIED_ORG.fullAddress} पर या ${VERIFIED_ORG.phonesDisplayJoined} पर संपर्क करें।`,
          mr: `${brandName} शी ${VERIFIED_ORG.fullAddress} येथे किंवा ${VERIFIED_ORG.phonesDisplayJoined} वर संपर्क साधा.`,
        },
        lang,
      );
    } else if (basePath === '/faq') {
      breadcrumbName = t(UI.nav.faqs, lang);
      title = t(
        {
          en: 'Frequently Asked Questions | Janiv Beghar Nivara Kendra',
          hi: 'अक्सर पूछे जाने वाले प्रश्न | जाणीव बेघर निवारा केंद्र',
          mr: 'नेहमी विचारले जाणारे प्रश्न | जाणीव बेघर निवारा केंद्र',
        },
        lang,
      );
      description = t(
        {
          en: 'Answers to common questions about shelter services, UPI donation verification, receipts, volunteering, and resident privacy.',
          hi: 'आश्रय सेवाओं, यूपीआई दान सत्यापन, रसीद, स्वयंसेवा और निवासियों की गोपनीयता से जुड़े सामान्य प्रश्नों के स्पष्ट उत्तर।',
          mr: 'निवारा सेवा, यूपीआय देणगी पडताळणी, पावती, स्वयंसेवा आणि रहिवाशांच्या गोपनीयतेबद्दलच्या नेहमीच्या प्रश्नांची उत्तरे.',
        },
        lang,
      );
    } else if (
      basePath === '/legal/privacy-policy' ||
      basePath === '/privacy-policy' ||
      basePath === '/legal/terms-of-use' ||
      basePath === '/terms-of-use' ||
      basePath === '/legal/cookie-policy' ||
      basePath === '/cookie-policy'
    ) {
      const docKey = basePath.includes('terms')
        ? 'terms-of-use'
        : basePath.includes('cookie')
          ? 'cookie-policy'
          : 'privacy-policy';
      const doc = LEGAL_DOCS[docKey];
      breadcrumbName = t(doc.title, lang);
      title = `${t(doc.title, lang)} | ${brandName}`;
      description = t(doc.subtitle, lang);
    } else if (basePath === '/admin') {
      breadcrumbName = 'Admin';
      title = 'Admin & Donation Verification | Janiv Beghar Nivara Kendra';
    }

    document.title = title;
    document.documentElement.lang = lang;

    upsertMeta('name', 'description', description);
    upsertMeta('name', 'keywords', t(SEO_KEYWORDS, lang));
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:site_name', brandName);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:locale', lang === 'mr' ? 'mr_IN' : lang === 'hi' ? 'hi_IN' : 'en_IN');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);

    if (basePath === '/admin') {
      upsertMeta('name', 'robots', 'noindex, nofollow');
    } else {
      upsertMeta('name', 'robots', 'index, follow');
    }

    const gsc = import.meta.env.VITE_GSC_VERIFICATION;
    if (gsc) {
      upsertMeta('name', 'google-site-verification', String(gsc));
    }

    upsertLink('canonical', canonicalUrl);
    upsertLink('alternate', enUrl, 'en');
    upsertLink('alternate', hiUrl, 'hi');
    upsertLink('alternate', mrUrl, 'mr');
    upsertLink('alternate', enUrl, 'x-default');

    upsertJsonLd('organization', {
      '@context': 'https://schema.org',
      '@type': 'NGO',
      name: brandName,
      alternateName: [
        VERIFIED_ORG.englishName,
        VERIFIED_ORG.marathiName,
        VERIFIED_ORG.operatingOrgEnglish,
        VERIFIED_ORG.operatingOrgDevanagari,
      ],
      url: siteRootUrl,
      telephone: ['+91-9420904335', '+91-8421112489'],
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
      description: t(DEFAULT_SEO_DESC, lang),
    });

    const homeUrl = `${origin}${withBasePath(buildLocalizedPath('/', lang), APP_BASE_URL)}`;
    const breadcrumbItems = [
      { '@type': 'ListItem', position: 1, name: t(UI.nav.home, lang), item: homeUrl },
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
  }, [basePath, config.consentedStories, lang, pathname]);

  return null;
}
