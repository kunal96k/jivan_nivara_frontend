import { useState } from 'react';
import { ChevronDown, Phone } from 'lucide-react';
import { Link, useRouter } from '../context/RouterContext';
import { MEDIA_LIBRARY } from '../data/mediaLibrary';
import { FAQ_ITEMS, VERIFIED_ORG } from '../data/siteData';
import { t, type LocalizedText } from '../i18n/types';
import { filterByCategory } from '../utils/ngoLogic';
import { PageHero } from '../components/PageHero';

const FAQ_CATS: { key: string; label: LocalizedText }[] = [
  { key: 'all', label: { en: 'All Questions', hi: 'सभी प्रश्न', mr: 'सर्व प्रश्न' } },
  { key: 'shelter', label: { en: 'Shelter & Services', hi: 'आश्रय व सेवाएँ', mr: 'निवारा व सेवा' } },
  { key: 'donations', label: { en: 'Donations & Verification', hi: 'दान एवं सत्यापन', mr: 'देणगी व पडताळणी' } },
  { key: 'volunteering', label: { en: 'Volunteering & Visits', hi: 'स्वयंसेवा एवं भेंट', mr: 'स्वयंसेवा व भेट' } },
];

export function FaqPage() {
  const { lang } = useRouter();
  const [category, setCategory] = useState('all');
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const visibleFaqs = filterByCategory(
    FAQ_ITEMS.map((item) => ({ ...item, category: item.categoryKey })),
    category === 'all' ? 'All' : category,
  );

  return (
    <div className="bg-white text-[#1f1f1f]">
      <PageHero
        kicker={t({ en: 'FREQUENTLY ASKED QUESTIONS', hi: 'अक्सर पूछे जाने वाले प्रश्न', mr: 'नेहमी विचारले जाणारे प्रश्न' }, lang)}
        title={t(
          {
            en: 'Clear Answers About Our Shelter & UPI Donations',
            hi: 'हमारे आश्रय केंद्र और यूपीआई दान से जुड़े स्पष्ट उत्तर',
            mr: 'आमच्या निवारा केंद्राबद्दल व यूपीआय देणगीबाबत स्पष्ट उत्तरे',
          },
          lang,
        )}
        subtitle={t(
          {
            en: 'Learn how Janiv Beghar Nivara Kendra supports homeless women and vulnerable individuals, how UPI payment verification works, and how you can help.',
            hi: 'जानें कि जाणीव बेघर निवारा केंद्र बेघर महिलाओं व असहाय लोगों की सहायता कैसे करता है और यूपीआई भुगतान सत्यापन प्रक्रिया कैसे चलती है।',
            mr: 'जाणीव बेघर निवारा केंद्र बेघर महिला व निराधार व्यक्तींना कसा आधार देते आणि यूपीआय पडताळणी प्रक्रिया कशी कार्य करते हे जाणून घ्या.',
          },
          lang,
        )}
        image={MEDIA_LIBRARY.clothingEssentials.src}
        imageAlt={t(MEDIA_LIBRARY.clothingEssentials.alt, lang)}
      />

      <section className="py-[96px]">
        <div className="max-w-[920px] mx-auto px-5 sm:px-8">
          <div className="flex flex-wrap gap-2.5 mb-10">
            {FAQ_CATS.map((cat) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => setCategory(cat.key)}
                className={`px-5 py-2.5 rounded-full text-[13px] font-medium transition-colors cursor-pointer ${
                  category === cat.key
                    ? 'bg-[#1f1f1f] text-white'
                    : 'bg-[#f6f6f6] text-[#555555] hover:bg-[#ebebeb]'
                }`}
              >
                {t(cat.label, lang)}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {visibleFaqs.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className="border border-black/10 rounded-[12px] overflow-hidden bg-white transition-colors"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#fafafa] transition-colors cursor-pointer"
                  >
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#c85a38]">
                        {t(item.categoryLabel, lang)}
                      </span>
                      <h2 className="mt-1 text-[18px] font-semibold text-[#1f1f1f] leading-[1.35]">
                        {t(item.question, lang)}
                      </h2>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 text-[#555555] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 text-[15px] leading-[1.7] text-[#555555] border-t border-black/5">
                      {t(item.answer, lang)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-12 bg-[#f6f6f6] rounded-[12px] p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h3 className="text-[22px] font-bold tracking-[-0.02em]">
                {t({ en: 'Still have a question?', hi: 'क्या आपका कोई और प्रश्न है?', mr: 'अजून काही प्रश्न आहेत का?' }, lang)}
              </h3>
              <p className="mt-1.5 text-[15px] text-[#555555]">
                {t(
                  {
                    en: `Call our centre directly on ${VERIFIED_ORG.phonesDisplayJoined} or send us a message.`,
                    hi: `हमारे केंद्र पर ${VERIFIED_ORG.phonesDisplayJoined} पर सीधे कॉल करें या संदेश भेजें।`,
                    mr: `आमच्या केंद्रावर ${VERIFIED_ORG.phonesDisplayJoined} वर थेट फोन करा किंवा संदेश पाठवा.`,
                  },
                  lang,
                )}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              {VERIFIED_ORG.phoneContacts.map((phone) => (
                <a
                  key={phone.telHref}
                  href={phone.telHref}
                  className="inline-flex items-center gap-2 bg-white border border-black/15 hover:bg-[#fafafa] text-[#1f1f1f] text-[14px] font-medium px-5 py-3 rounded-[4px] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#c85a38]" />
                  {phone.display}
                </a>
              ))}
              <Link
                to="/contact"
                className="inline-flex items-center justify-center bg-[#f1c777] hover:bg-[#e5b65f] text-[#1f1f1f] text-[14px] font-semibold px-6 py-3 rounded-[4px] transition-colors"
              >
                {t({ en: 'Contact Us', hi: 'संपर्क करें', mr: 'संपर्क साधा' }, lang)}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
