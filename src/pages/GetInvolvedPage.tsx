import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { MEDIA_LIBRARY } from '../data/mediaLibrary';
import { VOLUNTEER_AREAS } from '../data/siteData';
import { SUPPORTED_LANGUAGES, t } from '../i18n/types';
import { UI } from '../i18n/uiStrings';
import { validateVolunteerForm } from '../utils/ngoLogic';
import { PageHero } from '../components/PageHero';

export function GetInvolvedPage() {
  const { lang } = useRouter();
  const [form, setForm] = useState({
    fullName: '',
    mobile: '',
    email: '',
    city: '',
    pinCode: '',
    areaOfSupport: VOLUNTEER_AREAS[0].key,
    availability: 'Weekends',
    preferredLanguage: lang,
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    const res = validateVolunteerForm(form, lang);
    if (!res.valid) {
      setErrors(res.errors);
      return;
    }
    setErrors({});
    setSubmitting(true);
    try {
      const response = await fetch('/api/volunteers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (response.ok) {
        setSubmittedName(form.fullName.trim());
        setForm({
          fullName: '',
          mobile: '',
          email: '',
          city: '',
          pinCode: '',
          areaOfSupport: VOLUNTEER_AREAS[0].key,
          availability: 'Weekends',
          preferredLanguage: lang,
          message: '',
        });
      } else {
        const data = (await response.json().catch(() => ({}))) as { error?: string };
        setSubmitError(
          data.error ||
            (lang === 'hi'
              ? 'पंजीकरण जमा नहीं हो सका। कृपया पुनः प्रयास करें।'
              : lang === 'mr'
                ? 'नोंदणी सबमिट होऊ शकली नाही. कृपया पुन्हा प्रयत्न करा.'
                : 'Unable to submit registration. Please try again.'),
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
        kicker={t(UI.home.volunteerKicker, lang)}
        title={t(UI.home.volunteerHeading, lang)}
        subtitle={t(UI.home.volunteerBody, lang)}
        image={MEDIA_LIBRARY.womenRehab.src}
        imageAlt={t(MEDIA_LIBRARY.womenRehab.alt, lang)}
        imagePosition={MEDIA_LIBRARY.womenRehab.objectPosition || 'object-top'}
      />

      <section className="py-[88px] lg:py-[128px]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Engagement Paths (All 7 volunteer tracks) */}
            <div className="lg:col-span-5 space-y-4">
              <div className="mb-6">
                <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#c85a38]">
                  {lang === 'hi' ? 'सहयोग के क्षेत्र' : lang === 'mr' ? 'सहभागाची क्षेत्रे' : 'WAYS TO VOLUNTEER'}
                </p>
                <h2 className="mt-3 text-[30px] sm:text-[38px] font-bold leading-[1.1]">
                  {t(UI.home.volunteerHeading, lang)}
                </h2>
                <p className="mt-3 text-[15px] leading-[1.65] text-[#555555]">
                  {lang === 'hi'
                    ? 'आश्रय केंद्र केवल दीवारों से नहीं, समाज के स्नेह से चलता है। आप भोजन, वस्त्र संग्रह, स्वास्थ्य समन्वय या सप्ताह के कुछ घंटे देकर किसी के जीवन में बड़ा बदलाव ला सकते हैं।'
                    : lang === 'mr'
                      ? 'निवारा केंद्र समाजाच्या आपुलकीवर चालते. अन्नदान, वस्त्र संकलन, आरोग्य मदत समन्वय किंवा आठवड्यातील थोडा वेळ देऊन तुम्ही एखाद्याच्या आयुष्यात मोठा बदल घडवू शकता.'
                      : 'A shelter stays strong through community care. Whether you have a few hours a week, dry rations or clean clothes to organize, medical skills to lend, or simply wish to spread awareness, there is a meaningful role for you here.'}
                </p>
              </div>

              {VOLUNTEER_AREAS.map((area) => (
                <div
                  key={area.key}
                  className="p-5 rounded-[8px] border border-black/10 bg-[#faf9f6]"
                >
                  <h3 className="text-[17px] font-semibold text-[#1f1f1f]">{t(area.label, lang)}</h3>
                  <p className="mt-1.5 text-[14px] leading-[1.6] text-[#555555]">
                    {t(area.description, lang)}
                  </p>
                </div>
              ))}
            </div>

            {/* Right Become a Volunteer Form */}
            <div className="lg:col-span-6 lg:col-start-7">
              <div className="p-7 sm:p-10 rounded-[10px] border border-black/10 bg-white shadow-[0_12px_36px_rgba(0,0,0,0.05)]">
                <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#c85a38]">
                  {t(UI.nav.becomeVolunteer, lang)}
                </p>
                <h3 className="mt-2 text-[26px] sm:text-[28px] font-bold text-[#1f1f1f]">
                  {lang === 'hi'
                    ? 'स्वयंसेवक पंजीकरण फ़ॉर्म'
                    : lang === 'mr'
                      ? 'स्वयंसेवक नोंदणी अर्ज'
                      : 'Volunteer Registration Form'}
                </h3>

                {submittedName ? (
                  <div
                    role="status"
                    className="mt-6 p-6 rounded-[8px] bg-[#e0f0ef]/60 border border-[#0f6d66]/25"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-[#0f6d66] shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-[18px] font-semibold text-[#1f1f1f]">
                          {lang === 'hi'
                            ? `धन्यवाद, ${submittedName}!`
                            : lang === 'mr'
                              ? `धन्यवाद, ${submittedName}!`
                              : `Thank you, ${submittedName}!`}
                        </h4>
                        <p className="mt-1.5 text-[14px] leading-[1.65] text-[#444444]">
                          {lang === 'hi'
                            ? 'आपका स्वयंसेवक पंजीकरण प्राप्त हो गया है। जाणीव बेघर निवारा केंद्र की टीम शीघ्र ही आपसे संपर्क करेगी।'
                            : lang === 'mr'
                              ? 'तुमचा स्वयंसेवक अर्ज प्राप्त झाला आहे. जाणीव बेघर निवारा केंद्राची टीम लवकरच तुमच्याशी संपर्क साधेल.'
                              : 'Your volunteer registration has been received by Janiv Beghar Nivara Kendra. Our coordinator will connect with you shortly.'}
                        </p>
                        <button
                          type="button"
                          onClick={() => setSubmittedName(null)}
                          className="mt-4 text-[14px] font-semibold text-[#c85a38] hover:underline cursor-pointer"
                        >
                          {lang === 'hi'
                            ? 'नया पंजीकरण करें'
                            : lang === 'mr'
                              ? 'नवीन अर्ज भरा'
                              : 'Submit another registration'}
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                    <div>
                      <label htmlFor="vol-name" className="block text-[13px] font-medium text-[#444444] mb-1.5">
                        {t(UI.forms.fullNameLabel, lang)} *
                      </label>
                      <input
                        id="vol-name"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder={t(UI.forms.fullNamePlaceholder, lang)}
                        className="w-full px-4 py-3 rounded-[4px] border border-black/15 text-[15px] focus:outline-none focus:border-[#00344e]"
                      />
                      {errors.fullName && (
                        <p role="alert" className="mt-1 text-[13px] text-[#c85a38]">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="vol-mobile" className="block text-[13px] font-medium text-[#444444] mb-1.5">
                          {t(UI.forms.mobileLabel, lang)}
                        </label>
                        <input
                          id="vol-mobile"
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
                        <label htmlFor="vol-email" className="block text-[13px] font-medium text-[#444444] mb-1.5">
                          {t(UI.forms.emailLabel, lang)}
                        </label>
                        <input
                          id="vol-email"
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

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="vol-city" className="block text-[13px] font-medium text-[#444444] mb-1.5">
                          {t(UI.forms.cityLabel, lang)}
                        </label>
                        <input
                          id="vol-city"
                          type="text"
                          value={form.city}
                          onChange={(e) => setForm({ ...form, city: e.target.value })}
                          placeholder={t(UI.forms.cityPlaceholder, lang)}
                          className="w-full px-4 py-3 rounded-[4px] border border-black/15 text-[15px] focus:outline-none focus:border-[#00344e]"
                        />
                        {errors.city && (
                          <p role="alert" className="mt-1 text-[13px] text-[#c85a38]">
                            {errors.city}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="vol-pin" className="block text-[13px] font-medium text-[#444444] mb-1.5">
                          {t(UI.forms.pinCodeLabel, lang)}
                        </label>
                        <input
                          id="vol-pin"
                          type="text"
                          maxLength={6}
                          value={form.pinCode}
                          onChange={(e) => setForm({ ...form, pinCode: e.target.value.replace(/[^\d]/g, '') })}
                          placeholder={t(UI.forms.pinCodePlaceholder, lang)}
                          className="w-full px-4 py-3 rounded-[4px] border border-black/15 text-[15px] focus:outline-none focus:border-[#00344e]"
                        />
                        {errors.pinCode && (
                          <p role="alert" className="mt-1 text-[13px] text-[#c85a38]">
                            {errors.pinCode}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="vol-area" className="block text-[13px] font-medium text-[#444444] mb-1.5">
                          {lang === 'hi' ? 'सेवा का क्षेत्र' : lang === 'mr' ? 'स्वयंसेवेचे क्षेत्र' : 'Area of Support'}
                        </label>
                        <select
                          id="vol-area"
                          value={form.areaOfSupport}
                          onChange={(e) => setForm({ ...form, areaOfSupport: e.target.value })}
                          className="w-full px-4 py-3 rounded-[4px] border border-black/15 bg-white text-[15px] focus:outline-none focus:border-[#00344e]"
                        >
                          {VOLUNTEER_AREAS.map((area) => (
                            <option key={area.key} value={area.key}>
                              {t(area.label, lang)}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="vol-lang" className="block text-[13px] font-medium text-[#444444] mb-1.5">
                          {t(UI.forms.preferredLanguageLabel, lang)}
                        </label>
                        <select
                          id="vol-lang"
                          value={form.preferredLanguage}
                          onChange={(e) =>
                            setForm({ ...form, preferredLanguage: e.target.value as 'en' | 'hi' | 'mr' })
                          }
                          className="w-full px-4 py-3 rounded-[4px] border border-black/15 bg-white text-[15px] focus:outline-none focus:border-[#00344e]"
                        >
                          {SUPPORTED_LANGUAGES.map((l) => (
                            <option key={l.code} value={l.code}>
                              {l.nativeName}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="vol-message" className="block text-[13px] font-medium text-[#444444] mb-1.5">
                        {t(UI.forms.messageLabel, lang)}
                      </label>
                      <textarea
                        id="vol-message"
                        rows={3}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder={t(UI.forms.messagePlaceholder, lang)}
                        className="w-full px-4 py-3 rounded-[4px] border border-black/15 text-[15px] focus:outline-none focus:border-[#00344e]"
                      />
                    </div>

                    {submitError && (
                      <p role="alert" className="p-3.5 rounded-[6px] bg-[#fdf2ee] text-[#c85a38] text-[13px] font-medium">
                        {submitError}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="mt-2 w-full py-3.5 px-6 rounded-[4px] bg-[#1f1f1f] hover:bg-[#333333] text-white text-[15px] font-medium transition-colors cursor-pointer disabled:opacity-60"
                    >
                      {submitting ? t(UI.forms.sending, lang) : t(UI.nav.becomeVolunteer, lang)}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
