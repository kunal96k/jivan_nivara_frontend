import React, { useState } from 'react';
import { CheckCircle2, ExternalLink, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { useSiteConfig } from '../context/SiteConfigContext';
import { MEDIA_LIBRARY } from '../data/mediaLibrary';
import { VERIFIED_ORG } from '../data/siteData';
import { t } from '../i18n/types';
import { UI } from '../i18n/uiStrings';
import { validateContactForm } from '../utils/ngoLogic';
import { PageHero } from '../components/PageHero';

export function ContactPage() {
  const { lang } = useRouter();
  const { config } = useSiteConfig();
  const [form, setForm] = useState({
    name: '',
    mobile: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    const res = validateContactForm(form, lang);
    if (!res.valid) {
      setErrors(res.errors);
      setSent(false);
      return;
    }
    setErrors({});
    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (response.ok) {
        setSent(true);
        setForm({ name: '', mobile: '', email: '', subject: '', message: '' });
      } else {
        const data = (await response.json().catch(() => ({}))) as { error?: string };
        setSubmitError(
          data.error ||
            (lang === 'hi'
              ? 'पूछताछ जमा नहीं हो सकी। कृपया पुनः प्रयास करें।'
              : lang === 'mr'
                ? 'चौकशी सबमिट होऊ शकली नाही. कृपया पुन्हा प्रयत्न करा.'
                : 'Unable to submit enquiry. Please try again.'),
        );
      }
    } catch {
      setSubmitError(
        lang === 'hi'
          ? 'सर्वर से संपर्क नहीं हो सका। कृपया पुनः प्रयास करें।'
          : lang === 'mr'
            ? 'सर्व्हरशी संपर्क होऊ शकला नाही. कृपया पुन्हा प्रयत्न करा.'
            : 'Could not reach the server. Please try again.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white text-[#1f1f1f]">
      <PageHero
        kicker={t(UI.nav.contact, lang)}
        title={t(UI.brand.fullName, lang)}
        subtitle={`${t(UI.brand.operatedByLabel, lang)} · ${VERIFIED_ORG.fullAddress}`}
        image={MEDIA_LIBRARY.communityBanner.src}
        imageAlt={t(MEDIA_LIBRARY.communityBanner.alt, lang)}
        imagePosition={MEDIA_LIBRARY.communityBanner.objectPosition}
      />

      <section className="py-[88px] lg:py-[128px]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Verified Nashik Contact Channels */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#c85a38]">
                  {t(UI.footer.contactInfo, lang)}
                </p>
                <h2 className="mt-2.5 text-[32px] sm:text-[40px] font-bold leading-[1.1]">
                  {lang === 'hi'
                    ? 'हमसे जुड़ें'
                    : lang === 'mr'
                      ? 'आमच्याशी संपर्क साधा'
                      : 'Reach us'}
                </h2>
                <p className="mt-3 text-[15px] leading-[1.65] text-[#555555]">
                  {lang === 'hi'
                    ? 'यदि आपको सड़क पर किसी बेघर या असहाय महिला के लिए सहायता चाहिए, या आप भोजन, वस्त्र दान, स्वयंसेवा अथवा अपनी दान रसीद के बारे में पूछना चाहते हैं—तो सीधे कॉल करें या संदेश भेजें।'
                    : lang === 'mr'
                      ? 'रस्त्यावर कोणी बेघर किंवा निराधार महिला अडचणीत दिसल्यास, किंवा अन्नधान्य, कपडे, स्वयंसेवा अथवा देणगी पावतीबाबत चौकशी करायची असल्यास आमच्याशी थेट संपर्क साधा.'
                      : 'Reach out anytime if someone needs urgent shelter support, if you would like to donate food grains or clean clothing, join as a volunteer, or ask about a donation receipt.'}
                </p>
              </div>

              <div className="space-y-4">
                <div className="p-5 rounded-[8px] border border-black/10 bg-[#faf9f6] flex items-start gap-4">
                  <span className="w-10 h-10 rounded-full bg-[#fbf1dc] text-[#c85a38] inline-flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-[12px] font-semibold uppercase tracking-[0.05em] text-[#666666]">
                      {t(UI.footer.addressHeading, lang)}
                    </p>
                    <p className="mt-1 text-[15px] font-medium text-[#1f1f1f] leading-[1.5]">
                      {VERIFIED_ORG.fullAddress}
                    </p>
                    <a
                      href={VERIFIED_ORG.googleMapsHref}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#c85a38] hover:underline"
                    >
                      <span>
                        {lang === 'hi'
                          ? 'Google Maps पर स्थान देखें'
                          : lang === 'mr'
                            ? 'Google Maps वर पत्ता पहा'
                            : 'Open in Google Maps'}
                      </span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <div className="p-5 rounded-[8px] border border-black/10 bg-[#faf9f6] flex items-start gap-4">
                  <span className="w-10 h-10 rounded-full bg-[#fbf1dc] text-[#c85a38] inline-flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </span>
                  <div className="flex-1">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.05em] text-[#666666]">
                      {t(UI.footer.phoneHeading, lang)}
                    </p>
                    <div className="mt-1 space-y-1">
                      {VERIFIED_ORG.phoneContacts.map((phone) => (
                        <a
                          key={phone.telHref}
                          href={phone.telHref}
                          className="text-[17px] sm:text-[18px] font-bold text-[#1f1f1f] hover:text-[#c85a38] block tabular-nums"
                        >
                          {phone.display}
                        </a>
                      ))}
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      {VERIFIED_ORG.phoneContacts.map((phone, idx) => (
                        <a
                          key={phone.telHref}
                          href={phone.telHref}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[4px] bg-[#1f1f1f] hover:bg-[#333333] text-white text-[13px] font-medium transition-colors tabular-nums"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          <span>
                            {lang === 'hi'
                              ? `कॉल ${idx + 1}`
                              : lang === 'mr'
                                ? `कॉल ${idx + 1}`
                                : `Call ${idx + 1}`}
                          </span>
                        </a>
                      ))}
                      <a
                        href={VERIFIED_ORG.whatsappHref}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[4px] bg-[#0f6d66] hover:bg-[#0b544f] text-white text-[13px] font-medium transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="p-5 rounded-[8px] border border-black/10 bg-[#faf9f6] flex items-start gap-4">
                  <span className="w-10 h-10 rounded-full bg-[#fbf1dc] text-[#c85a38] inline-flex items-center justify-center shrink-0">
                    <Instagram className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-[12px] font-semibold uppercase tracking-[0.05em] text-[#666666]">
                      Instagram
                    </p>
                    <a
                      href={VERIFIED_ORG.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-0.5 text-[16px] font-semibold text-[#1f1f1f] hover:text-[#c85a38] inline-flex items-center gap-1.5"
                    >
                      <span>{VERIFIED_ORG.instagramHandle}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                {config.officialEmail && (
                  <div className="p-5 rounded-[8px] border border-black/10 bg-[#faf9f6] flex items-start gap-4">
                    <span className="w-10 h-10 rounded-full bg-[#fbf1dc] text-[#c85a38] inline-flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-[12px] font-semibold uppercase tracking-[0.05em] text-[#666666]">
                        {t(UI.footer.emailHeading, lang)}
                      </p>
                      <a
                        href={`mailto:${config.officialEmail}`}
                        className="mt-0.5 text-[15px] font-semibold text-[#1f1f1f] hover:text-[#c85a38] break-all"
                      >
                        {config.officialEmail}
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Validated Contact Enquiry Form */}
            <div className="lg:col-span-6 lg:col-start-7">
              <div className="p-7 sm:p-10 rounded-[10px] border border-black/10 bg-white shadow-[0_12px_36px_rgba(0,0,0,0.05)]">
                <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#c85a38]">
                  {lang === 'hi' ? 'संदेश भेजें' : lang === 'mr' ? 'संदेश पाठवा' : 'CONTACT ENQUIRY'}
                </p>
                <h2 className="mt-2 text-[26px] sm:text-[28px] font-bold">
                  {lang === 'hi' ? 'अपनी पूछताछ लिखें' : lang === 'mr' ? 'तुमची चौकशी नोंदवा' : 'Send us a message'}
                </h2>

                {sent && (
                  <div
                    role="status"
                    className="mt-5 p-5 rounded-[8px] bg-[#e0f0ef]/65 border border-[#0f6d66]/25 flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#0f6d66] shrink-0 mt-0.5" />
                    <p className="text-[14px] leading-[1.6] text-[#1f1f1f]">
                      {lang === 'hi'
                        ? 'जाणीव बेघर निवारा केंद्र को संदेश भेजने के लिए धन्यवाद। हमारी टीम शीघ्र ही आपसे संपर्क करेगी।'
                        : lang === 'mr'
                          ? 'जाणीव बेघर निवारा केंद्राशी संपर्क साधल्याबद्दल धन्यवाद. आमची टीम लवकरच तुमच्याशी संपर्क साधेल.'
                          : 'Thank you for contacting Janiv Beghar Nivara Kendra. Our team has received your enquiry.'}
                    </p>
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-[13px] font-medium text-[#444444] mb-1.5">
                      {t(UI.forms.fullNameLabel, lang)} *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder={t(UI.forms.fullNamePlaceholder, lang)}
                      className="w-full px-4 py-3 rounded-[4px] border border-black/15 text-[15px] focus:outline-none focus:border-[#00344e]"
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1 text-[13px] text-[#c85a38]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-mobile" className="block text-[13px] font-medium text-[#444444] mb-1.5">
                        {t(UI.forms.mobileLabel, lang)}
                      </label>
                      <input
                        id="contact-mobile"
                        type="tel"
                        value={form.mobile}
                        onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                        placeholder={t(UI.forms.mobilePlaceholder, lang)}
                        className="w-full px-4 py-3 rounded-[4px] border border-black/15 text-[15px] focus:outline-none focus:border-[#00344e]"
                      />
                      {errors.mobile && (
                        <p role="alert" className="mt-1 text-[13px] text-[#c85a38]">
                          {errors.mobile}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-[13px] font-medium text-[#444444] mb-1.5">
                        {t(UI.forms.emailLabel, lang)}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder={t(UI.forms.emailPlaceholder, lang)}
                        className="w-full px-4 py-3 rounded-[4px] border border-black/15 text-[15px] focus:outline-none focus:border-[#00344e]"
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1 text-[13px] text-[#c85a38]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-[13px] font-medium text-[#444444] mb-1.5">
                      {t(UI.forms.subjectLabel, lang)}
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      placeholder={t(UI.forms.subjectPlaceholder, lang)}
                      className="w-full px-4 py-3 rounded-[4px] border border-black/15 text-[15px] focus:outline-none focus:border-[#00344e]"
                    />
                    {errors.subject && (
                      <p role="alert" className="mt-1 text-[13px] text-[#c85a38]">
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-[13px] font-medium text-[#444444] mb-1.5">
                      {t(UI.forms.messageLabel, lang)}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder={t(UI.forms.messagePlaceholder, lang)}
                      className="w-full px-4 py-3 rounded-[4px] border border-black/15 text-[15px] focus:outline-none focus:border-[#00344e]"
                    />
                    {errors.message && (
                      <p role="alert" className="mt-1 text-[13px] text-[#c85a38]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <p role="alert" className="p-3.5 rounded-[6px] bg-[#fdf2ee] text-[#c85a38] text-[13px] font-medium">
                      {submitError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 px-6 rounded-[4px] bg-[#c85a38] hover:bg-[#b04b2c] text-white text-[15px] font-medium transition-colors cursor-pointer disabled:opacity-60"
                  >
                    {submitting ? t(UI.forms.sending, lang) : t(UI.forms.submit, lang)}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
