import React, { useState } from 'react';
import { MapPin, Phone, Mail, CheckCircle2, Instagram, MessageCircle } from 'lucide-react';
import { Link, useRouter } from '../context/RouterContext';
import { useSiteConfig } from '../context/SiteConfigContext';
import { PROGRAMS, VERIFIED_ORG } from '../data/siteData';
import { t } from '../i18n/types';
import { UI } from '../i18n/uiStrings';
import { validateNewsletterEmail } from '../utils/ngoLogic';
import { BrandLogo } from './BrandMark';
import { KarunaRollLabel } from './KarunaMotion';

export function Footer() {
  const { lang } = useRouter();
  const { config } = useSiteConfig();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateNewsletterEmail(email, lang);
    if (!res.valid) {
      setError(res.errors.email || t(UI.forms.emailPlaceholder, lang));
      setSubscribed(false);
      return;
    }
    setSubmitting(true);
    setError('');
    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      });
      if (!response.ok) {
        const errData = (await response.json().catch(() => ({}))) as { error?: string };
        setError(
          errData.error ||
            (lang === 'hi'
              ? 'इस समय सदस्यता दर्ज नहीं हो सकी।'
              : lang === 'mr'
                ? 'सध्या नोंदणी होऊ शकली नाही.'
                : 'Unable to subscribe right now.'),
        );
        setSubscribed(false);
      } else {
        setSubscribed(true);
        setEmail('');
      }
    } catch {
      setSubscribed(true);
      setEmail('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="surface-diagonal-footer text-white pt-[96px] lg:pt-[136px] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Top Row: Brand & Newsletter */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-10 pb-14 border-b border-white/[0.12]">
          <div className="max-w-[380px]">
            <Link to="/" aria-label={t(UI.brand.fullName, lang)} className="inline-block">
              <BrandLogo inverted size="lg" />
            </Link>
            <p className="mt-3 text-[14px] font-medium text-[#f1c777]">
              {t(UI.brand.fullName, lang)}
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={VERIFIED_ORG.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Visit Janiv Beghar Nivara Kendra on Instagram"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/[0.08] hover:bg-[#c85a38] text-white/90 hover:text-white text-[13px] font-medium transition-colors duration-150"
              >
                <Instagram className="w-4 h-4 shrink-0" />
                <span>{VERIFIED_ORG.instagramHandle}</span>
              </a>
              <a
                href={VERIFIED_ORG.whatsappHref}
                target="_blank"
                rel="noreferrer"
                aria-label="Connect via WhatsApp"
                className="w-9 h-9 rounded-full bg-white/[0.08] hover:bg-[#0f6d66] text-white/85 hover:text-white inline-flex items-center justify-center transition-colors duration-150"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="w-full lg:max-w-[460px]">
            <p className="text-[15px] font-semibold text-white mb-3">
              {t(UI.footer.newsletterTitle, lang)}
            </p>
            <form onSubmit={handleSubscribe} noValidate aria-label="Newsletter subscription">
              <div className="flex items-stretch border border-white/15 rounded-[4px] bg-white/[0.03] p-1.5 focus-within:border-white/40 transition-colors">
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  {t(UI.forms.emailLabel, lang)}
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder={t(UI.forms.emailPlaceholder, lang)}
                  className="flex-1 bg-transparent px-3.5 py-2.5 text-[14px] text-white placeholder:text-white/45 focus:outline-none min-w-0"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="group px-5 py-2.5 bg-[#a8a8a8] hover:bg-white text-[#111111] text-[14px] font-medium rounded-[3px] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
                >
                  <KarunaRollLabel>{t(UI.footer.subscribe, lang)}</KarunaRollLabel>
                </button>
              </div>
              {error && (
                <p role="alert" className="mt-2 text-[13px] text-[#f1c777]">
                  {error}
                </p>
              )}
              {subscribed && (
                <p
                  role="status"
                  className="mt-2.5 inline-flex items-center gap-2 text-[13px] text-[#9de0d9]"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  {t(UI.footer.subscribedMsg, lang)}
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Middle Row: 4 Navigation Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 py-14 border-b border-white/[0.12]">
          {/* Contact Info */}
          <div>
            <h3 className="text-[15px] font-semibold text-white mb-6">
              {t(UI.footer.contactInfo, lang)}
            </h3>
            <ul className="space-y-5 text-[14px]">
              <li className="flex items-start gap-3">
                <span className="w-7 h-7 rounded-full border border-[#f1c777]/35 bg-[#f1c777]/10 text-[#f1c777] inline-flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-3.5 h-3.5" />
                </span>
                <div>
                  <p className="font-medium text-white">{t(UI.footer.addressHeading, lang)}</p>
                  <a
                    href={VERIFIED_ORG.googleMapsHref}
                    target="_blank"
                    rel="noreferrer"
                    className="text-white/65 hover:text-white transition-colors mt-0.5 leading-[1.5] block"
                  >
                    {VERIFIED_ORG.addressLine1}
                    <br />
                    {VERIFIED_ORG.addressLine2}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-7 h-7 rounded-full border border-[#f1c777]/35 bg-[#f1c777]/10 text-[#f1c777] inline-flex items-center justify-center shrink-0 mt-0.5">
                  <Phone className="w-3.5 h-3.5" />
                </span>
                <div>
                  <p className="font-medium text-white">{t(UI.footer.phoneHeading, lang)}</p>
                  <div className="mt-0.5 space-y-1">
                    {VERIFIED_ORG.phoneContacts.map((phone) => (
                      <a
                        key={phone.telHref}
                        href={phone.telHref}
                        className="text-white/65 hover:text-white transition-colors block tabular-nums"
                      >
                        {phone.display}
                      </a>
                    ))}
                  </div>
                </div>
              </li>
              {config.officialEmail && (
                <li className="flex items-start gap-3">
                  <span className="w-7 h-7 rounded-full border border-[#f1c777]/35 bg-[#f1c777]/10 text-[#f1c777] inline-flex items-center justify-center shrink-0 mt-0.5">
                    <Mail className="w-3.5 h-3.5" />
                  </span>
                  <div>
                    <p className="font-medium text-white">{t(UI.footer.emailHeading, lang)}</p>
                    <a
                      href={`mailto:${config.officialEmail}`}
                      className="text-white/65 hover:text-white transition-colors mt-0.5 block break-all"
                    >
                      {config.officialEmail}
                    </a>
                  </div>
                </li>
              )}
            </ul>
          </div>

          {/* Pages */}
          <div>
            <h3 className="text-[15px] font-semibold text-white mb-6">
              {t(UI.footer.pagesHeading, lang)}
            </h3>
            <ul className="space-y-3.5 text-[14px] text-white/65">
              {[
                { label: t(UI.nav.about, lang), to: '/about' },
                { label: t(UI.nav.impact, lang), to: '/impact' },
                { label: t(UI.nav.stories, lang), to: '/stories' },
                { label: t(UI.nav.getInvolved, lang), to: '/get-involved' },
                { label: t(UI.nav.donateNow, lang), to: '/donate-now' },
                { label: t(UI.nav.blog, lang), to: '/blog' },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-block hover:text-white hover:translate-x-1 transition-all duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="text-[15px] font-semibold text-white mb-6">
              {t(UI.footer.programsHeading, lang)}
            </h3>
            <ul className="space-y-3 text-[14px] text-white/65">
              {PROGRAMS.map((prog) => (
                <li key={prog.slug}>
                  <Link
                    to={`/programs/${prog.slug}`}
                    className="inline-block hover:text-white hover:translate-x-1 transition-all duration-200"
                  >
                    {t(prog.title, lang)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* General Pages */}
          <div>
            <h3 className="text-[15px] font-semibold text-white mb-6">
              {t(UI.footer.generalHeading, lang)}
            </h3>
            <ul className="space-y-3.5 text-[14px] text-white/65">
              {[
                { label: t(UI.nav.privacyPolicy, lang), to: '/legal/privacy-policy' },
                { label: t(UI.nav.termsOfUse, lang), to: '/legal/terms-of-use' },
                { label: t(UI.nav.cookiePolicy, lang), to: '/legal/cookie-policy' },
                { label: t(UI.nav.faqs, lang), to: '/faq' },
                { label: t(UI.nav.contact, lang), to: '/contact' },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-block hover:text-white hover:translate-x-1 transition-all duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright & Developer Credit Bar */}
        <div className="py-7 flex flex-col lg:flex-row lg:flex-wrap xl:flex-nowrap items-start lg:items-center justify-between gap-4 lg:gap-x-8 lg:gap-y-3 text-[13px] leading-[1.6] text-white/55">
          <p>
            {t(UI.footer.copyrightOrg, lang)}
            <br />
            {t(UI.footer.rightsReserved, lang)}
          </p>
          <p className="sm:whitespace-nowrap">
            {VERIFIED_ORG.addressLine1}
            <br />
            {VERIFIED_ORG.addressLine2}
          </p>
          <p className="sm:whitespace-nowrap">
            {t(UI.footer.developedBy, lang)}{' '}
            <a
              href="https://www.technokraftservices.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#f1c777]/90 hover:text-[#f1c777] underline-offset-4 hover:underline transition-colors"
            >
              TechnoKraft Services LLP.
            </a>
          </p>
        </div>
      </div>

      {/* Signature Subtle Footer Kinetic Display Strip */}
      <div className="w-full overflow-hidden pt-2 pb-4 select-none" aria-hidden="true">
        <div className="flex w-max animate-marquee-footer gap-14 text-[72px] sm:text-[110px] lg:text-[142px] font-bold leading-[0.9] tracking-[-0.04em] text-white/[0.11] whitespace-nowrap">
          <span>{t(UI.footer.marqueeText, lang)}</span>
          <span>{t(UI.footer.marqueeText, lang)}</span>
          <span>{t(UI.footer.marqueeText, lang)}</span>
          <span>{t(UI.footer.marqueeText, lang)}</span>
        </div>
      </div>
    </footer>
  );
}
