import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Copy,
  ExternalLink,
  Printer,
  QrCode,
  Search,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { useSiteConfig } from '../context/SiteConfigContext';
import { MEDIA_LIBRARY } from '../data/mediaLibrary';
import { PROGRAMS, VERIFIED_ORG } from '../data/siteData';
import { t } from '../i18n/types';
import { getDonationStatusLabel, getPurposeLabel, UI } from '../i18n/uiStrings';
import {
  buildUpiDeepLink,
  formatInr,
  INDIAN_STATES,
  SUGGESTED_DONATION_AMOUNTS_INR,
  validateDonationLookupInput,
  validateDonationStep1,
  validatePaymentReferenceStep,
  validateScreenshotFile,
} from '../utils/ngoLogic';
import { PageHero } from '../components/PageHero';

type FlowStep = 1 | 2 | 4 | 5;

interface SubmittedSummary {
  referenceNumber: string;
  status: string;
  amount: number;
  paymentDate: string;
  transactionId: string;
  hasScreenshot: boolean;
}

interface LookupResult {
  referenceNumber: string;
  donorName: string;
  amount: number;
  purpose: string;
  transactionId: string;
  paymentDate: string;
  paymentMethod: string;
  status: 'Pending Verification' | 'Verified' | 'Rejected';
  verifiedAt: string | null;
  receiptEligible: boolean;
  officialEmail: string;
}

export function DonatePage() {
  const { search, lang } = useRouter();
  const { config } = useSiteConfig();
  const initialParams = useMemo(() => new URLSearchParams(search), [search]);
  const parsedAmount = Number(initialParams.get('amount'));
  const initialAmount = Number.isFinite(parsedAmount) && parsedAmount >= 10 ? parsedAmount : 501;
  const initialProgram = initialParams.get('program') || 'general-shelter-support';

  const [step, setStep] = useState<FlowStep>(1);
  const [frequency, setFrequency] = useState<'once' | 'monthly'>('once');
  const [amount, setAmount] = useState<number>(initialAmount);
  const [customAmount, setCustomAmount] = useState<string>(String(initialAmount));
  const [purpose, setPurpose] = useState<string>(initialProgram);

  // Step 1 donor fields
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [pinCode, setPinCode] = useState('');
  const [pan, setPan] = useState('');
  const [message, setMessage] = useState('');

  // Step 4 payment reference fields
  const [transactionId, setTransactionId] = useState('');
  const [paymentDate, setPaymentDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [screenshotFileName, setScreenshotFileName] = useState('');
  const [screenshotDataUrl, setScreenshotDataUrl] = useState<string | null>(null);
  const [screenshotError, setScreenshotError] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitted, setSubmitted] = useState<SubmittedSummary | null>(null);

  // Public receipt & verification status lookup
  const [lookupRef, setLookupRef] = useState('');
  const [lookupMobile, setLookupMobile] = useState('');
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState('');
  const [lookupResult, setLookupResult] = useState<LookupResult | null>(null);

  const activeUpiId = (config.upiId || VERIFIED_ORG.upiId).trim();

  const upiDeepLink = buildUpiDeepLink({
    upiId: activeUpiId,
    payeeName: VERIFIED_ORG.englishName,
    amount,
    note: `Donation - ${getPurposeLabel(purpose, 'en', PROGRAMS)}`,
  });

  const handleSelectAmount = (val: number) => {
    setAmount(val);
    setCustomAmount(String(val));
    if (errors.amount) setErrors((prev) => ({ ...prev, amount: '' }));
  };

  const handleStep1Continue = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateDonationStep1(
      {
        fullName,
        mobile,
        email,
        amount,
        purpose,
        address,
        city,
        state,
        pinCode,
        pan,
      },
      lang,
    );
    if (!res.valid) {
      setErrors(res.errors);
      return;
    }
    setErrors({});
    setStep(2);
    window.scrollTo({ top: 260, behavior: 'smooth' });
  };

  const handleCopyUpi = async () => {
    if (!activeUpiId) return;
    try {
      await navigator.clipboard.writeText(activeUpiId);
      setCopiedUpi(true);
      window.setTimeout(() => setCopiedUpi(false), 2200);
    } catch {
      setCopiedUpi(false);
    }
  };

  const handleScreenshotChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setScreenshotError('');
    const file = e.target.files?.[0];
    if (!file) {
      setScreenshotFileName('');
      setScreenshotDataUrl(null);
      return;
    }
    const validationErr = validateScreenshotFile(file, config.maxScreenshotSizeMb, lang);
    if (validationErr) {
      setScreenshotError(validationErr);
      setScreenshotFileName('');
      setScreenshotDataUrl(null);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setScreenshotDataUrl(reader.result);
        setScreenshotFileName(file.name);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmitReference = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    const res = validatePaymentReferenceStep(
      { transactionId, paymentDate, amount },
      lang,
    );
    if (!res.valid) {
      setErrors(res.errors);
      return;
    }
    if (screenshotError) return;

    setErrors({});
    setSubmitting(true);
    try {
      const response = await fetch('/api/donations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          mobile,
          email,
          amount,
          frequency: config.monthlyRecurringEnabled ? frequency : 'once',
          purpose,
          address,
          city,
          state,
          pinCode,
          pan,
          message,
          transactionId,
          paymentDate,
          screenshotDataUrl: screenshotDataUrl || undefined,
        }),
      });
      const data = (await response.json()) as SubmittedSummary & {
        error?: string;
        errors?: Record<string, string>;
      };
      if (!response.ok) {
        const fieldMessages = data.errors ? Object.values(data.errors).filter(Boolean).join(' ') : '';
        setSubmitError(
          [data.error, fieldMessages].filter(Boolean).join(' ') ||
            (lang === 'hi'
              ? 'भुगतान विवरण जमा नहीं हो सका। कृपया पुनः प्रयास करें।'
              : lang === 'mr'
                ? 'पेमेंट तपशील सबमिट होऊ शकला नाही. कृपया पुन्हा प्रयत्न करा.'
                : 'Unable to submit payment details. Please try again.'),
        );
        return;
      }
      setSubmitted(data);
      setLookupRef(data.referenceNumber);
      setLookupMobile(mobile);
      setStep(5);
      window.scrollTo({ top: 260, behavior: 'smooth' });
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

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLookupError('');
    setLookupResult(null);
    const check = validateDonationLookupInput(
      { ref: lookupRef, mobile: lookupMobile },
      lang,
    );
    if (!check.valid) {
      setLookupError(
        check.errors.ref ||
          check.errors.mobile ||
          (lang === 'hi'
            ? 'कृपया अपनी जानकारी जाँचें।'
            : lang === 'mr'
              ? 'कृपया तुमची माहिती तपासा.'
              : 'Please check your input.'),
      );
      return;
    }
    setLookupLoading(true);
    try {
      const params = new URLSearchParams({ ref: lookupRef.trim() });
      if (lookupMobile.trim()) {
        params.set('mobile', lookupMobile.trim());
      }
      const res = await fetch(`/api/donations/lookup?${params.toString()}`);
      const data = (await res.json()) as LookupResult & { error?: string };
      if (!res.ok) {
        setLookupError(
          data.error ||
            (lang === 'hi'
              ? 'कोई मिलता-जुलता दान अभिलेख नहीं मिला।'
              : lang === 'mr'
                ? 'या संदर्भ क्रमांकाशी जुळणारी देणगी नोंद आढळली नाही.'
                : 'No matching record found.'),
        );
        return;
      }
      setLookupResult(data);
    } catch {
      setLookupError(
        lang === 'hi'
          ? 'इस समय दान स्थिति की जाँच नहीं हो सकी।'
          : lang === 'mr'
            ? 'सध्या देणगी स्थिती तपासता आली नाही.'
            : 'Unable to check donation status right now.',
      );
    } finally {
      setLookupLoading(false);
    }
  };

  const stepLabels = [
    {
      num: 1,
      label: lang === 'hi' ? '1. दाता विवरण' : lang === 'mr' ? '१. देणगीदार तपशील' : '1. Donor Info',
    },
    {
      num: 2,
      label: lang === 'hi' ? '2. यूपीआई भुगतान' : lang === 'mr' ? '२. यूपीआय पेमेंट' : '2. UPI QR Payment',
    },
    {
      num: 4,
      label: lang === 'hi' ? '3. संदर्भ व स्क्रीनशॉट' : lang === 'mr' ? '३. संदर्भ व स्क्रीनशॉट' : '3. Payment Reference',
    },
    {
      num: 5,
      label: lang === 'hi' ? '4. सत्यापन लंबित' : lang === 'mr' ? '४. पडताळणी प्रलंबित' : '4. Verification',
    },
  ];

  return (
    <div className="bg-white text-[#1f1f1f]">
      <PageHero
        kicker={t(UI.home.donationKicker, lang)}
        title={t(UI.home.donationHeading, lang)}
        subtitle={t(UI.home.donationSub, lang)}
        image={MEDIA_LIBRARY.heroShelter.src}
        imageAlt={t(MEDIA_LIBRARY.heroShelter.alt, lang)}
      />

      <section className="py-[72px] lg:py-[112px]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          {/* Stepper Indicator */}
          <div className="mb-10 flex flex-wrap items-center gap-2 sm:gap-3" aria-label="Donation progress">
            {stepLabels.map((item) => {
              const active = step === item.num;
              const passed = step > item.num;
              return (
                <div
                  key={item.num}
                  className={`px-3.5 py-2 rounded-[4px] text-[13px] font-semibold border transition-colors ${
                    active
                      ? 'bg-[#00344e] text-white border-[#00344e]'
                      : passed
                        ? 'bg-[#e0f0ef] text-[#0f6d66] border-[#0f6d66]/25'
                        : 'bg-[#f6f6f4] text-[#666666] border-black/10'
                  }`}
                >
                  {item.label}
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Main Left Column: 5-Step UPI Workflow */}
            <div className="lg:col-span-7">
              {/* STEP 1: DONOR INFORMATION */}
              {step === 1 && (
                <form
                  onSubmit={handleStep1Continue}
                  noValidate
                  className="p-6 sm:p-9 rounded-[10px] border border-black/10 bg-white shadow-[0_12px_36px_rgba(0,0,0,0.05)] space-y-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-black/10">
                    <div>
                      <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#c85a38]">
                        {lang === 'hi' ? 'चरण 1 · दाता जानकारी' : lang === 'mr' ? 'टप्पा १ · देणगीदार माहिती' : 'STEP 1 · DONOR INFORMATION'}
                      </p>
                      <h2 className="mt-1 text-[24px] sm:text-[28px] font-bold">
                        {t(UI.brand.fullName, lang)}
                      </h2>
                    </div>

                    {/* One-time default; Monthly only displayed when recurring is enabled in Admin */}
                    <div className="inline-flex p-1 rounded-[6px] bg-[#f4f4f2]">
                      <button
                        type="button"
                        onClick={() => setFrequency('once')}
                        className={`px-4 py-2 text-[13px] font-medium rounded-[4px] cursor-pointer ${
                          frequency === 'once' ? 'bg-[#1f1f1f] text-white' : 'text-[#555555]'
                        }`}
                      >
                        {lang === 'hi' ? 'एक बार दान' : lang === 'mr' ? 'एकवेळ देणगी' : 'One-Time'}
                      </button>
                      {config.monthlyRecurringEnabled && (
                        <button
                          type="button"
                          onClick={() => setFrequency('monthly')}
                          className={`px-4 py-2 text-[13px] font-medium rounded-[4px] cursor-pointer ${
                            frequency === 'monthly' ? 'bg-[#1f1f1f] text-white' : 'text-[#555555]'
                          }`}
                        >
                          {lang === 'hi' ? 'मासिक दान' : lang === 'mr' ? 'मासिक देणगी' : 'Monthly'}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Suggested Amounts: ₹101, ₹251, ₹501, ₹1,001, ₹2,501, ₹5,001 + Custom */}
                  <div>
                    <p className="text-[14px] font-semibold text-[#1f1f1f] mb-2.5">
                      {t(UI.forms.donationAmountLabel, lang)}
                    </p>
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                      {SUGGESTED_DONATION_AMOUNTS_INR.map((val) => {
                        const active = amount === val;
                        return (
                          <button
                            key={val}
                            type="button"
                            onClick={() => handleSelectAmount(val)}
                            className={`py-3 px-2 rounded-[6px] border text-[15px] font-bold tabular-nums transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#00344e] text-white border-[#00344e]'
                                : 'bg-white text-[#1f1f1f] border-black/15 hover:border-[#00344e]'
                            }`}
                          >
                            {formatInr(val)}
                          </button>
                        );
                      })}
                    </div>
                    <p className="mt-2 text-[12px] text-[#666666]">{t(UI.home.suggestedNote, lang)}</p>

                    <div className="mt-4">
                      <label htmlFor="donate-custom-amount" className="block text-[13px] font-medium text-[#444444] mb-1.5">
                        {lang === 'hi' ? 'अन्य राशि दर्ज करें (₹)' : lang === 'mr' ? 'इतर रक्कम लिहा (₹)' : 'Custom Amount (₹ INR)'}
                      </label>
                      <input
                        id="donate-custom-amount"
                        type="number"
                        min={10}
                        value={customAmount}
                        onChange={(e) => {
                          setCustomAmount(e.target.value);
                          setAmount(Number(e.target.value) || 0);
                          if (errors.amount) setErrors((prev) => ({ ...prev, amount: '' }));
                        }}
                        placeholder={t(UI.forms.donationAmountPlaceholder, lang)}
                        className="w-full px-4 py-3 rounded-[4px] border border-black/15 text-[16px] font-semibold tabular-nums focus:outline-none focus:border-[#00344e]"
                      />
                      {errors.amount && (
                        <p role="alert" className="mt-1 text-[13px] text-[#c85a38]">
                          {errors.amount}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Donation Purpose */}
                  <div>
                    <label htmlFor="donate-purpose" className="block text-[13px] font-medium text-[#444444] mb-1.5">
                      {t(UI.forms.donationPurposeLabel, lang)}
                    </label>
                    <select
                      id="donate-purpose"
                      value={purpose}
                      onChange={(e) => setPurpose(e.target.value)}
                      className="w-full px-4 py-3 rounded-[4px] border border-black/15 bg-white text-[15px] focus:outline-none focus:border-[#00344e]"
                    >
                      <option value="general-shelter-support">
                        {getPurposeLabel('general-shelter-support', lang, PROGRAMS)}
                      </option>
                      {PROGRAMS.map((p) => (
                        <option key={p.slug} value={p.slug}>
                          {t(p.title, lang)}
                        </option>
                      ))}
                    </select>
                    {errors.purpose && (
                      <p role="alert" className="mt-1 text-[13px] text-[#c85a38]">
                        {errors.purpose}
                      </p>
                    )}
                  </div>

                  {/* Donor Contact Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label htmlFor="donor-full-name" className="block text-[13px] font-medium text-[#444444] mb-1.5">
                        {t(UI.forms.fullNameLabel, lang)} *
                      </label>
                      <input
                        id="donor-full-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: '' }));
                        }}
                        placeholder={t(UI.forms.fullNamePlaceholder, lang)}
                        className="w-full px-4 py-3 rounded-[4px] border border-black/15 text-[15px] focus:outline-none focus:border-[#00344e]"
                      />
                      {errors.fullName && (
                        <p role="alert" className="mt-1 text-[13px] text-[#c85a38]">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="donor-mobile" className="block text-[13px] font-medium text-[#444444] mb-1.5">
                        {t(UI.forms.mobileLabel, lang)}
                      </label>
                      <input
                        id="donor-mobile"
                        type="tel"
                        value={mobile}
                        onChange={(e) => {
                          setMobile(e.target.value);
                          if (errors.mobile) setErrors((prev) => ({ ...prev, mobile: '' }));
                        }}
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
                      <label htmlFor="donor-email" className="block text-[13px] font-medium text-[#444444] mb-1.5">
                        {t(UI.forms.emailLabel, lang)}
                      </label>
                      <input
                        id="donor-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                        }}
                        placeholder={t(UI.forms.emailPlaceholder, lang)}
                        className="w-full px-4 py-3 rounded-[4px] border border-black/15 text-[15px] focus:outline-none focus:border-[#00344e]"
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1 text-[13px] text-[#c85a38]">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="donor-address" className="block text-[13px] font-medium text-[#444444] mb-1.5">
                        {t(UI.forms.addressLabel, lang)}
                      </label>
                      <input
                        id="donor-address"
                        type="text"
                        value={address}
                        onChange={(e) => {
                          setAddress(e.target.value);
                          if (errors.address) setErrors((prev) => ({ ...prev, address: '' }));
                        }}
                        placeholder={t(UI.forms.addressPlaceholder, lang)}
                        className="w-full px-4 py-3 rounded-[4px] border border-black/15 text-[15px] focus:outline-none focus:border-[#00344e]"
                      />
                      {errors.address && (
                        <p role="alert" className="mt-1 text-[13px] text-[#c85a38]">
                          {errors.address}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="donor-city" className="block text-[13px] font-medium text-[#444444] mb-1.5">
                        {t(UI.forms.cityLabel, lang)}
                      </label>
                      <input
                        id="donor-city"
                        type="text"
                        value={city}
                        onChange={(e) => {
                          setCity(e.target.value);
                          if (errors.city) setErrors((prev) => ({ ...prev, city: '' }));
                        }}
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
                      <label htmlFor="donor-state" className="block text-[13px] font-medium text-[#444444] mb-1.5">
                        {t(UI.forms.stateLabel, lang)}
                      </label>
                      <select
                        id="donor-state"
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        className="w-full px-4 py-3 rounded-[4px] border border-black/15 bg-white text-[15px] focus:outline-none focus:border-[#00344e]"
                      >
                        <option value="">{t(UI.forms.statePlaceholder, lang)}</option>
                        {INDIAN_STATES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                      {errors.state && (
                        <p role="alert" className="mt-1 text-[13px] text-[#c85a38]">
                          {errors.state}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="donor-pin" className="block text-[13px] font-medium text-[#444444] mb-1.5">
                        {t(UI.forms.pinCodeLabel, lang)}
                      </label>
                      <input
                        id="donor-pin"
                        type="text"
                        maxLength={6}
                        value={pinCode}
                        onChange={(e) => {
                          setPinCode(e.target.value.replace(/[^\d]/g, ''));
                          if (errors.pinCode) setErrors((prev) => ({ ...prev, pinCode: '' }));
                        }}
                        placeholder={t(UI.forms.pinCodePlaceholder, lang)}
                        className="w-full px-4 py-3 rounded-[4px] border border-black/15 text-[15px] focus:outline-none focus:border-[#00344e]"
                      />
                      {errors.pinCode && (
                        <p role="alert" className="mt-1 text-[13px] text-[#c85a38]">
                          {errors.pinCode}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="donor-pan" className="block text-[13px] font-medium text-[#444444] mb-1.5">
                        {t(UI.forms.panLabel, lang)}
                      </label>
                      <input
                        id="donor-pan"
                        type="text"
                        maxLength={10}
                        value={pan}
                        onChange={(e) => {
                          setPan(e.target.value.toUpperCase());
                          if (errors.pan) setErrors((prev) => ({ ...prev, pan: '' }));
                        }}
                        placeholder={t(UI.forms.panPlaceholder, lang)}
                        className="w-full px-4 py-3 rounded-[4px] border border-black/15 text-[15px] uppercase focus:outline-none focus:border-[#00344e]"
                      />
                      {errors.pan && (
                        <p role="alert" className="mt-1 text-[13px] text-[#c85a38]">
                          {errors.pan}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="donor-message" className="block text-[13px] font-medium text-[#444444] mb-1.5">
                        {t(UI.forms.messageLabel, lang)} ({lang === 'hi' ? 'वैकल्पिक' : lang === 'mr' ? 'ऐच्छिक' : 'Optional'})
                      </label>
                      <textarea
                        id="donor-message"
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={t(UI.forms.messagePlaceholder, lang)}
                        className="w-full px-4 py-3 rounded-[4px] border border-black/15 text-[15px] focus:outline-none focus:border-[#00344e]"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 px-6 rounded-[4px] bg-[#c85a38] hover:bg-[#b04b2c] text-white text-[15px] font-semibold transition-colors cursor-pointer"
                  >
                    {lang === 'hi'
                      ? `यूपीआई भुगतान की ओर बढ़ें (${formatInr(amount)})`
                      : lang === 'mr'
                        ? `यूपीआय पेमेंटकडे पुढे जा (${formatInr(amount)})`
                        : `Proceed to UPI Payment (${formatInr(amount)})`}
                  </button>
                </form>
              )}

              {/* STEP 2 & 3: UPI QR PAYMENT SCREEN */}
              {step === 2 && (
                <div className="p-6 sm:p-9 rounded-[10px] border border-black/10 bg-white shadow-[0_12px_36px_rgba(0,0,0,0.05)] space-y-6">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#555555] hover:text-[#1f1f1f] cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    {lang === 'hi' ? 'दाता विवरण बदलें' : lang === 'mr' ? 'देणगीदार तपशील बदला' : 'Edit Donor Details'}
                  </button>

                  <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-black/10">
                    <div>
                      <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#c85a38]">
                        {lang === 'hi' ? 'चरण 2 व 3 · यूपीआई भुगतान' : lang === 'mr' ? 'टप्पा २ व ३ · यूपीआय पेमेंट' : 'STEP 2 & 3 · UPI QR PAYMENT'}
                      </p>
                      <h2 className="mt-1 text-[24px] font-bold">{t(UI.brand.fullName, lang)}</h2>
                      <p className="text-[13px] text-[#555555] mt-0.5">
                        {t(UI.brand.operatedByLabel, lang)}
                      </p>
                    </div>
                    <div className="px-4 py-2.5 rounded-[6px] bg-[#fbf1dc] border border-[#f1c777]/60 text-right">
                      <p className="text-[11px] uppercase tracking-[0.06em] text-[#666666] font-semibold">
                        {lang === 'hi' ? 'दान राशि' : lang === 'mr' ? 'देणगी रक्कम' : 'Amount'}
                      </p>
                      <p className="text-[24px] font-bold text-[#1f1f1f] tabular-nums leading-tight">
                        {formatInr(amount)}
                      </p>
                    </div>
                  </div>

                  {/* Configurable Official UPI QR Box (Never invents a fake QR!) */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                    <div className="sm:col-span-5 flex flex-col items-center">
                      {config.upiQrImageUrl ? (
                        <div className="p-3 rounded-[8px] border border-black/15 bg-white shadow-xs w-[220px] aspect-square flex items-center justify-center">
                          <img
                            src={config.upiQrImageUrl}
                            alt="Official UPI QR Code for Janiv Beghar Nivara Kendra"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-contain"
                          />
                        </div>
                      ) : (
                        <div className="p-6 rounded-[8px] border-2 border-dashed border-black/20 bg-[#faf9f6] w-full max-w-[240px] aspect-square flex flex-col items-center justify-center text-center">
                          <QrCode className="w-12 h-12 text-[#888888]" />
                          <p className="mt-3 text-[13px] font-semibold text-[#1f1f1f]">
                            {lang === 'hi'
                              ? 'आधिकारिक यूपीआई क्यूआर सहायता'
                              : lang === 'mr'
                                ? 'अधिकृत यूपीआय क्यूआर मदत'
                                : 'Official UPI Payment Help'}
                          </p>
                          <p className="mt-1.5 text-[12px] leading-[1.45] text-[#666666]">
                            {lang === 'hi'
                              ? `यूपीआई भुगतान विवरण के लिए कृपया ${VERIFIED_ORG.phonesDisplayJoined} पर संपर्क करें या दाईं ओर यूपीआई आईडी देखें।`
                              : lang === 'mr'
                                ? `यूपीआय पेमेंट तपशीलासाठी कृपया ${VERIFIED_ORG.phonesDisplayJoined} वर संपर्क साधा किंवा उजवीकडील यूपीआय आयडी पहा.`
                                : `Call ${VERIFIED_ORG.phonesDisplayJoined} for immediate UPI assistance or use the Official UPI ID beside this box.`}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="sm:col-span-7 space-y-4">
                      <div className="p-4 rounded-[6px] bg-[#faf9f6] border border-black/10">
                        <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#666666]">
                          {lang === 'hi' ? 'आधिकारिक यूपीआई आईडी' : lang === 'mr' ? 'अधिकृत यूपीआय आयडी' : 'Official UPI ID'}
                        </p>
                        {activeUpiId ? (
                          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                            <code className="text-[16px] font-bold text-[#1f1f1f] break-all">
                              {activeUpiId}
                            </code>
                            <button
                              type="button"
                              onClick={handleCopyUpi}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] bg-[#1f1f1f] hover:bg-[#333333] text-white text-[12px] font-medium cursor-pointer"
                            >
                              <Copy className="w-3.5 h-3.5" />
                              {copiedUpi
                                ? lang === 'hi'
                                  ? 'कॉपी हुआ'
                                  : lang === 'mr'
                                    ? 'कॉपी झाले'
                                    : 'Copied'
                                : lang === 'hi'
                                  ? 'यूपीआई आईडी कॉपी करें'
                                  : lang === 'mr'
                                    ? 'यूपीआय आयडी कॉपी करा'
                                    : 'Copy UPI ID'}
                            </button>
                          </div>
                        ) : (
                          <p className="mt-1.5 text-[13px] text-[#666666]">
                            {lang === 'hi'
                              ? `आधिकारिक यूपीआई आईडी अभी सेट नहीं है (एडमिन पैनल से अद्यतन करें या ${VERIFIED_ORG.phonesDisplayJoined} पर पुष्टि करें)।`
                              : lang === 'mr'
                                ? `अधिकृत यूपीआय आयडी अद्याप सेट केलेला नाही (अॅडमिन पॅनलमधून अद्यतनित करा किंवा ${VERIFIED_ORG.phonesDisplayJoined} वर संपर्क साधा).`
                                : `Official UPI ID pending configuration (editable in Admin Portal, or confirm on ${VERIFIED_ORG.phonesDisplayJoined}).`}
                          </p>
                        )}
                      </div>

                      {upiDeepLink && (
                        <a
                          href={upiDeepLink}
                          className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-[4px] bg-[#00344e] hover:bg-[#00263a] text-white text-[14px] font-medium transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" />
                          {lang === 'hi'
                            ? 'यूपीआई ऐप खोलें (GPay / PhonePe / Paytm / BHIM)'
                            : lang === 'mr'
                              ? 'यूपीआय अॅप उघडा (GPay / PhonePe / Paytm / BHIM)'
                              : 'Open UPI App (Google Pay / PhonePe / Paytm / BHIM)'}
                        </a>
                      )}

                      <ol className="space-y-2 text-[14px] leading-[1.6] text-[#444444] list-decimal pl-5">
                        <li>
                          {lang === 'hi'
                            ? 'Google Pay, PhonePe, Paytm, BHIM या किसी भी यूपीआई ऐप से ऊपर दिया गया क्यूआर कोड स्कैन करें।'
                            : lang === 'mr'
                              ? 'Google Pay, PhonePe, Paytm, BHIM किंवा कोणत्याही यूपीआय अॅपद्वारे वरील क्यूआर कोड स्कॅन करा.'
                              : 'Scan the official QR code using Google Pay, PhonePe, Paytm, BHIM, or any UPI app.'}
                        </li>
                        <li>
                          {lang === 'hi'
                            ? `${formatInr(amount)} की राशि का भुगतान पूरा करें और 12 अंकों का ट्रांज़ैक्शन आईडी / यूटीआर नंबर नोट करें।`
                            : lang === 'mr'
                              ? `${formatInr(amount)} रकमेचे पेमेंट पूर्ण करा आणि ट्रान्झॅक्शन आयडी / यूटीआर क्रमांक नोंदवून ठेवा.`
                              : `Complete the payment of ${formatInr(amount)} and note your Transaction ID / UTR Number.`}
                        </li>
                        <li>
                          {lang === 'hi'
                            ? 'अगले चरण में ट्रांज़ैक्शन आईडी और वैकल्पिक भुगतान स्क्रीनशॉट दर्ज करें।'
                            : lang === 'mr'
                              ? 'पुढील टप्प्यात ट्रान्झॅक्शन आयडी आणि ऐच्छिक पेमेंट स्क्रीनशॉट सबमिट करा.'
                              : 'Proceed to Step 3 to submit your Transaction ID and optional payment screenshot for verification.'}
                        </li>
                      </ol>
                    </div>
                  </div>

                  <div className="p-4 rounded-[6px] bg-[#e0f0ef]/65 border border-[#0f6d66]/20 flex items-start gap-3 text-[13px] text-[#2a2a2a]">
                    <ShieldCheck className="w-5 h-5 text-[#0f6d66] shrink-0 mt-0.5" />
                    <p>
                      {lang === 'hi'
                        ? 'सुरक्षा सूचना: यह वेबसाइट कभी भी आपका यूपीआई पिन, कार्ड पिन या बैंकिंग पासवर्ड नहीं मांगती। भुगतान केवल आपके अपने यूपीआई ऐप में पूरा होता है।'
                        : lang === 'mr'
                          ? 'सुरक्षा सूचना: ही वेबसाईट कधीही तुमचा यूपीआय पिन, कार्ड पिन किंवा बँकिंग पासवर्ड विचारत नाही. पेमेंट फक्त तुमच्या यूपीआय अॅपमध्येच पूर्ण होते.'
                          : 'Security Notice: We never collect UPI PINs, card PINs, or banking passwords. Always complete payments inside your trusted UPI app.'}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setStep(4);
                      window.scrollTo({ top: 260, behavior: 'smooth' });
                    }}
                    className="w-full py-4 px-6 rounded-[4px] bg-[#c85a38] hover:bg-[#b04b2c] text-white text-[15px] font-semibold transition-colors cursor-pointer"
                  >
                    {lang === 'hi'
                      ? 'मैंने भुगतान कर दिया है · संदर्भ दर्ज करें'
                      : lang === 'mr'
                        ? 'मी पेमेंट पूर्ण केले आहे · संदर्भ क्रमांक लिहा'
                        : 'I Have Completed Payment · Enter Transaction Reference'}
                  </button>
                </div>
              )}

              {/* STEP 4: PAYMENT REFERENCE & OPTIONAL SCREENSHOT */}
              {step === 4 && (
                <form
                  onSubmit={handleSubmitReference}
                  noValidate
                  className="p-6 sm:p-9 rounded-[10px] border border-black/10 bg-white shadow-[0_12px_36px_rgba(0,0,0,0.05)] space-y-5"
                >
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#555555] hover:text-[#1f1f1f] cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    {lang === 'hi' ? 'क्यूआर स्क्रीन पर वापस जाएँ' : lang === 'mr' ? 'क्यूआर स्क्रीनवर परत जा' : 'Back to UPI QR Screen'}
                  </button>

                  <div className="pb-4 border-b border-black/10">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#c85a38]">
                      {lang === 'hi' ? 'चरण 4 · भुगतान संदर्भ' : lang === 'mr' ? 'टप्पा ४ · पेमेंट संदर्भ' : 'STEP 4 · PAYMENT REFERENCE'}
                    </p>
                    <h2 className="mt-1 text-[24px] font-bold">
                      {lang === 'hi'
                        ? 'सत्यापन के लिए ट्रांज़ैक्शन विवरण दर्ज करें'
                        : lang === 'mr'
                          ? 'पडताळणीसाठी पेमेंट संदर्भ तपशील सबमिट करा'
                          : 'Submit Payment Reference for Verification'}
                    </h2>
                  </div>

                  <div>
                    <label htmlFor="ref-utr" className="block text-[13px] font-medium text-[#444444] mb-1.5">
                      {t(UI.forms.transactionIdLabel, lang)}
                    </label>
                    <input
                      id="ref-utr"
                      type="text"
                      value={transactionId}
                      onChange={(e) => {
                        setTransactionId(e.target.value);
                        if (errors.transactionId) setErrors((prev) => ({ ...prev, transactionId: '' }));
                      }}
                      placeholder={t(UI.forms.transactionIdPlaceholder, lang)}
                      className="w-full px-4 py-3 rounded-[4px] border border-black/15 text-[15px] font-medium focus:outline-none focus:border-[#00344e]"
                    />
                    {errors.transactionId && (
                      <p role="alert" className="mt-1 text-[13px] text-[#c85a38]">
                        {errors.transactionId}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="ref-date" className="block text-[13px] font-medium text-[#444444] mb-1.5">
                        {t(UI.forms.paymentDateLabel, lang)}
                      </label>
                      <input
                        id="ref-date"
                        type="date"
                        value={paymentDate}
                        onChange={(e) => {
                          setPaymentDate(e.target.value);
                          if (errors.paymentDate) setErrors((prev) => ({ ...prev, paymentDate: '' }));
                        }}
                        className="w-full px-4 py-3 rounded-[4px] border border-black/15 text-[15px] focus:outline-none focus:border-[#00344e]"
                      />
                      {errors.paymentDate && (
                        <p role="alert" className="mt-1 text-[13px] text-[#c85a38]">
                          {errors.paymentDate}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="ref-amount" className="block text-[13px] font-medium text-[#444444] mb-1.5">
                        {t(UI.forms.donationAmountLabel, lang)}
                      </label>
                      <input
                        id="ref-amount"
                        type="number"
                        min={10}
                        value={amount}
                        onChange={(e) => {
                          setAmount(Number(e.target.value) || 0);
                          setCustomAmount(e.target.value);
                          if (errors.amount) setErrors((prev) => ({ ...prev, amount: '' }));
                        }}
                        className="w-full px-4 py-3 rounded-[4px] border border-black/15 text-[15px] font-semibold tabular-nums focus:outline-none focus:border-[#00344e]"
                      />
                      {errors.amount && (
                        <p role="alert" className="mt-1 text-[13px] text-[#c85a38]">
                          {errors.amount}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Optional Screenshot Upload */}
                  <div>
                    <label htmlFor="ref-screenshot" className="block text-[13px] font-medium text-[#444444] mb-1.5">
                      {t(UI.forms.screenshotLabel, lang)}
                    </label>
                    <label
                      htmlFor="ref-screenshot"
                      className="flex flex-col items-center justify-center p-6 rounded-[8px] border-2 border-dashed border-black/15 hover:border-[#00344e] bg-[#faf9f6] cursor-pointer transition-colors text-center"
                    >
                      <Upload className="w-6 h-6 text-[#555555]" />
                      <span className="mt-2 text-[14px] font-medium text-[#1f1f1f]">
                        {screenshotFileName || t(UI.forms.screenshotLabel, lang)}
                      </span>
                      <span className="mt-1 text-[12px] text-[#666666]">
                        JPG, JPEG, PNG, WEBP · Max {config.maxScreenshotSizeMb} MB ·{' '}
                        {lang === 'hi'
                          ? 'स्क्रीनशॉट अपलोड करना पूर्णतः वैकल्पिक है'
                          : lang === 'mr'
                            ? 'स्क्रीनशॉट अपलोड करणे पूर्णपणे ऐच्छिक आहे'
                            : 'Uploading a screenshot is completely optional'}
                      </span>
                      <input
                        id="ref-screenshot"
                        type="file"
                        accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                        onChange={handleScreenshotChange}
                        className="sr-only"
                      />
                    </label>
                    {screenshotError && (
                      <p role="alert" className="mt-1.5 text-[13px] text-[#c85a38]">
                        {screenshotError}
                      </p>
                    )}
                  </div>

                  <div className="p-4 rounded-[6px] bg-[#fbf1dc]/80 border border-[#f1c777]/60 flex items-start gap-2.5 text-[13px] text-[#3a3a3a]">
                    <AlertCircle className="w-4 h-4 text-[#c85a38] shrink-0 mt-0.5" />
                    <p>
                      {lang === 'hi'
                        ? 'आपका दान संदर्भ तुरंत "सत्यापन लंबित" स्थिति में दर्ज हो जाएगा। हमारी टीम द्वारा बैंक/यूपीआई रिकॉर्ड की पुष्टि होते ही आपकी आधिकारिक रसीद डाउनलोड के लिए तैयार हो जाएगी।'
                        : lang === 'mr'
                          ? 'तुमचा देणगी संदर्भ तात्काळ "पडताळणी प्रलंबित" म्हणून जतन केला जाईल. आमच्या टीमकडून बँक/यूपीआय नोंदींची खात्री होताच तुमची अधिकृत पावती तयार होईल.'
                          : 'Your submission is saved immediately as Pending Verification. As soon as our team confirms the transfer in bank/UPI records, your official donation receipt unlocks for printing.'}
                    </p>
                  </div>

                  {submitError && (
                    <p role="alert" className="p-3.5 rounded-[6px] bg-[#fdf2ee] text-[#c85a38] text-[13px] font-medium">
                      {submitError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 px-6 rounded-[4px] bg-[#c85a38] hover:bg-[#b04b2c] text-white text-[15px] font-semibold transition-colors cursor-pointer disabled:opacity-60"
                  >
                    {submitting
                      ? t(UI.forms.sending, lang)
                      : lang === 'hi'
                        ? 'सत्यापन हेतु दान सबमिट करें'
                        : lang === 'mr'
                          ? 'पडताळणीसाठी देणगी सबमिट करा'
                          : 'Submit Donation for Verification'}
                  </button>
                </form>
              )}

              {/* STEP 5: PENDING VERIFICATION CONFIRMATION */}
              {step === 5 && submitted && (
                <div
                  role="status"
                  className="p-7 sm:p-10 rounded-[10px] border border-[#0f6d66]/30 bg-[#e0f0ef]/45 space-y-6"
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#0f6d66] text-white">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-[#f1c777] text-[#1f1f1f] text-[11px] font-semibold uppercase tracking-[0.06em]">
                      {getDonationStatusLabel(submitted.status, lang)}
                    </span>
                    <h2 className="mt-3 text-[28px] sm:text-[32px] font-bold text-[#1f1f1f]">
                      {lang === 'hi'
                        ? 'आपका दान संदर्भ सफलतापूर्वक दर्ज हुआ'
                        : lang === 'mr'
                          ? 'तुमचा देणगी संदर्भ यशस्वीरीत्या नोंदवला गेला'
                          : 'Donation Reference Submitted'}
                    </h2>
                    <p className="mt-2.5 text-[15px] leading-[1.7] text-[#3a3a3a]">
                      {lang === 'hi'
                        ? 'आपका योगदान "सत्यापन लंबित" स्थिति में सुरक्षित रूप से दर्ज कर लिया गया है। प्रशासक द्वारा बैंक/यूपीआई अभिलेख से सत्यापन पूर्ण होने के बाद आपकी आधिकारिक दान रसीद उपलब्ध हो जाएगी।'
                        : lang === 'mr'
                          ? 'तुमची देणगी "पडताळणी प्रलंबित" स्थितीत सुरक्षितपणे नोंदवली गेली आहे. प्रशासनाकडून बँक/यूपीआय नोंदींशी पडताळणी पूर्ण झाल्यावर तुमची अधिकृत देणगी पावती उपलब्ध होईल.'
                          : 'Your contribution has been recorded as Pending Verification and the administrator has been notified. Once payment is verified against organization records, your official donation receipt will become available via the Verification Status Lookup panel.'}
                    </p>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white rounded-[8px] p-5 border border-black/[0.08] text-[14px]">
                    <div>
                      <dt className="text-[#666666]">
                        {lang === 'hi' ? 'दान संदर्भ संख्या' : lang === 'mr' ? 'देणगी संदर्भ क्रमांक' : 'Donation Reference Number'}
                      </dt>
                      <dd className="font-bold text-[#00344e] text-[16px] mt-0.5 tabular-nums">
                        {submitted.referenceNumber}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#666666]">
                        {lang === 'hi' ? 'सत्यापन स्थिति' : lang === 'mr' ? 'पडताळणी स्थिती' : 'Verification Status'}
                      </dt>
                      <dd className="font-semibold text-[#c85a38] mt-0.5">
                        {getDonationStatusLabel(submitted.status, lang)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#666666]">{t(UI.forms.donationAmountLabel, lang)}</dt>
                      <dd className="font-semibold text-[#1f1f1f] mt-0.5 tabular-nums">
                        {formatInr(submitted.amount)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#666666]">{t(UI.forms.transactionIdLabel, lang)}</dt>
                      <dd className="font-semibold text-[#1f1f1f] mt-0.5 tabular-nums break-all">
                        {submitted.transactionId || '—'}
                      </dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(null);
                      setTransactionId('');
                      setScreenshotFileName('');
                      setScreenshotDataUrl(null);
                      setStep(1);
                    }}
                    className="px-6 py-3 rounded-[4px] bg-[#1f1f1f] hover:bg-[#333333] text-white text-[14px] font-medium transition-colors cursor-pointer"
                  >
                    {lang === 'hi' ? 'एक और सहयोग करें' : lang === 'mr' ? 'आणखी एक देणगी द्या' : 'Make Another Donation'}
                  </button>
                </div>
              )}
            </div>

            {/* Right Column: Official Details & Verification Status / Official Receipt Lookup */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-7 sm:p-8 rounded-[8px] bg-[#00344e] text-white">
                <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#f1c777]">
                  {t(UI.brand.fullName, lang)}
                </p>
                <h2 className="mt-2.5 text-[24px] font-bold leading-[1.2]">
                  {lang === 'hi'
                    ? 'सुरक्षित एवं पारदर्शी दान प्रक्रिया'
                    : lang === 'mr'
                      ? 'सुरक्षित व पारदर्शक देणगी प्रक्रिया'
                      : 'Transparent UPI Verification'}
                </h2>
                <p className="mt-3 text-[14px] leading-[1.65] text-white/80">
                  {t(UI.brand.operatedByLabel, lang)}
                </p>
                <div className="mt-5 pt-5 border-t border-white/15 space-y-2.5 text-[14px] text-white/85">
                  <p className="flex flex-wrap items-center gap-2">
                    <strong>
                      {lang === 'hi' ? 'यूपीआई आईडी:' : lang === 'mr' ? 'यूपीआय आयडी:' : 'Official UPI ID:'}
                    </strong>{' '}
                    <code className="px-2 py-0.5 rounded bg-white/10 text-[#f1c777] font-semibold break-all">
                      {activeUpiId}
                    </code>
                    <button
                      type="button"
                      onClick={handleCopyUpi}
                      className="inline-flex items-center gap-1 text-[12px] text-white/85 hover:text-[#f1c777] underline cursor-pointer"
                    >
                      <Copy className="w-3 h-3" />
                      {copiedUpi
                        ? lang === 'hi'
                          ? 'कॉपी हुआ'
                          : lang === 'mr'
                            ? 'कॉपी झाले'
                            : 'Copied'
                        : lang === 'hi'
                          ? 'कॉपी'
                          : lang === 'mr'
                            ? 'कॉपी'
                            : 'Copy'}
                    </button>
                  </p>
                  <p>
                    <strong>{t(UI.footer.addressHeading, lang)}</strong> {VERIFIED_ORG.fullAddress}
                  </p>
                  <p>
                    <strong>{t(UI.footer.phoneHeading, lang)}</strong>{' '}
                    {VERIFIED_ORG.phoneContacts.map((phone, idx) => (
                      <span key={phone.telHref}>
                        {idx > 0 && ' / '}
                        <a href={phone.telHref} className="underline hover:text-[#f1c777] tabular-nums">
                          {phone.display}
                        </a>
                      </span>
                    ))}
                  </p>
                </div>
              </div>

              {/* Donation Verification Status & Official Receipt Lookup */}
              <div className="p-6 sm:p-7 rounded-[8px] border border-black/10 bg-[#faf9f6]">
                <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#c85a38]">
                  <Search className="w-4 h-4" />
                  <span>
                    {lang === 'hi'
                      ? 'दान स्थिति एवं आधिकारिक रसीद'
                      : lang === 'mr'
                        ? 'देणगी स्थिती व अधिकृत पावती'
                        : 'CHECK STATUS & OFFICIAL RECEIPT'}
                  </span>
                </div>
                <p className="mt-2 text-[14px] leading-[1.55] text-[#555555]">
                  {lang === 'hi'
                    ? 'सत्यापन स्थिति देखने के लिए अपनी दान संदर्भ संख्या दर्ज करें (मोबाइल नंबर वैकल्पिक)। सत्यापित होने पर आधिकारिक रसीद यहाँ प्रिंट करें।'
                    : lang === 'mr'
                      ? 'पडताळणी स्थिती पाहण्यासाठी तुमचा देणगी संदर्भ क्रमांक लिहा (मोबाईल नंबर ऐच्छिक). पडताळणी पूर्ण झाल्यावर अधिकृत पावती येथे प्रिंट करा.'
                      : 'Enter your Donation Reference Number (Mobile Number optional) to check verification status. Official receipts unlock only after verification.'}
                </p>

                <form onSubmit={handleLookup} className="mt-4 space-y-3" noValidate>
                  <div>
                    <label htmlFor="lookup-ref" className="block text-[12px] font-medium text-[#444444] mb-1">
                      {lang === 'hi' ? 'दान संदर्भ संख्या' : lang === 'mr' ? 'देणगी संदर्भ क्रमांक' : 'Donation Reference Number'} *
                    </label>
                    <input
                      id="lookup-ref"
                      type="text"
                      value={lookupRef}
                      onChange={(e) => setLookupRef(e.target.value.toUpperCase())}
                      placeholder="JBNK-YYYYMMDD-XXXXX"
                      className="w-full px-3.5 py-2.5 rounded-[4px] border border-black/15 bg-white text-[14px] uppercase focus:outline-none focus:border-[#00344e]"
                    />
                  </div>
                  <div>
                    <label htmlFor="lookup-mobile" className="block text-[12px] font-medium text-[#444444] mb-1">
                      {t(UI.forms.mobileLabel, lang)} ({lang === 'hi' ? 'वैकल्पिक' : lang === 'mr' ? 'ऐच्छिक' : 'Optional'})
                    </label>
                    <input
                      id="lookup-mobile"
                      type="tel"
                      value={lookupMobile}
                      onChange={(e) => setLookupMobile(e.target.value)}
                      placeholder={t(UI.forms.mobilePlaceholder, lang)}
                      className="w-full px-3.5 py-2.5 rounded-[4px] border border-black/15 bg-white text-[14px] focus:outline-none focus:border-[#00344e]"
                    />
                  </div>
                  {lookupError && (
                    <p role="alert" className="text-[13px] text-[#c85a38]">
                      {lookupError}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={lookupLoading}
                    className="w-full py-2.5 px-4 rounded-[4px] bg-[#1f1f1f] hover:bg-[#333333] text-white text-[14px] font-medium transition-colors cursor-pointer"
                  >
                    {lookupLoading
                      ? '...'
                      : lang === 'hi'
                        ? 'स्थिति जांचें'
                        : lang === 'mr'
                          ? 'स्थिती तपासा'
                          : 'Check Status'}
                  </button>
                </form>

                {lookupResult && (
                  <div className="mt-5 p-5 rounded-[8px] bg-white border border-black/12 space-y-3 text-[13px]">
                    <div className="flex items-center justify-between gap-2 pb-3 border-b border-black/10">
                      <span className="font-bold text-[#1f1f1f]">{lookupResult.referenceNumber}</span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                          lookupResult.status === 'Verified'
                            ? 'bg-[#e0f0ef] text-[#0f6d66]'
                            : lookupResult.status === 'Rejected'
                              ? 'bg-[#fdf2ee] text-[#c85a38]'
                              : 'bg-[#fbf1dc] text-[#8a5a00]'
                        }`}
                      >
                        {getDonationStatusLabel(lookupResult.status, lang)}
                      </span>
                    </div>

                    {lookupResult.receiptEligible ? (
                      <div className="space-y-2">
                        <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#0f6d66]">
                          {lang === 'hi'
                            ? 'आधिकारिक दान रसीद (सत्यापित)'
                            : lang === 'mr'
                              ? 'अधिकृत देणगी पावती (पडताळणी पूर्ण)'
                              : 'OFFICIAL DONATION RECEIPT'}
                        </p>
                        <p className="font-bold text-[15px] text-[#1f1f1f]">
                          {t(UI.brand.fullName, lang)}
                        </p>
                        <p className="text-[12px] text-[#555555]">
                          {t(UI.brand.operatingOrg, lang)} · {VERIFIED_ORG.fullAddress} · {VERIFIED_ORG.phonesDisplayJoined}
                        </p>
                        <div className="pt-2 grid grid-cols-2 gap-2 text-[13px]">
                          <div>
                            <span className="text-[#666666] block">
                              {lang === 'hi' ? 'दाता' : lang === 'mr' ? 'देणगीदार' : 'Donor'}
                            </span>
                            <strong>{lookupResult.donorName}</strong>
                          </div>
                          <div>
                            <span className="text-[#666666] block">
                              {lang === 'hi' ? 'राशि' : lang === 'mr' ? 'रक्कम' : 'Amount'}
                            </span>
                            <strong className="tabular-nums">{formatInr(lookupResult.amount)}</strong>
                          </div>
                          <div>
                            <span className="text-[#666666] block">
                              {lang === 'hi' ? 'UTR / लेनदेन संदर्भ' : lang === 'mr' ? 'UTR / व्यवहार संदर्भ' : 'UTR / Txn Ref'}
                            </span>
                            <strong className="tabular-nums break-all">{lookupResult.transactionId || '—'}</strong>
                          </div>
                          <div>
                            <span className="text-[#666666] block">
                              {lang === 'hi' ? 'तारीख / माध्यम' : lang === 'mr' ? 'तारीख / पद्धत' : 'Date / Method'}
                            </span>
                            <strong>{[lookupResult.paymentDate, lookupResult.paymentMethod].filter(Boolean).join(' · ')}</strong>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => window.print()}
                          className="mt-3 w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-[4px] bg-[#0f6d66] hover:bg-[#0b544f] text-white text-[13px] font-medium cursor-pointer"
                        >
                          <Printer className="w-4 h-4" />
                          {lang === 'hi' ? 'रसीद प्रिंट करें' : lang === 'mr' ? 'पावती प्रिंट करा' : 'Print Official Receipt'}
                        </button>
                      </div>
                    ) : (
                      <p className="text-[#555555] leading-[1.55]">
                        {lookupResult.status === 'Rejected'
                          ? lang === 'hi'
                            ? `यह भुगतान संदर्भ सत्यापित नहीं हो सका। किसी भी सहायता हेतु कृपया ${VERIFIED_ORG.phonesDisplayJoined} पर संपर्क करें।`
                            : lang === 'mr'
                              ? `हा पेमेंट संदर्भ पडताळता आला नाही. मदतीसाठी कृपया ${VERIFIED_ORG.phonesDisplayJoined} वर संपर्क साधा.`
                              : `This payment reference could not be verified. Please contact ${VERIFIED_ORG.phonesDisplayJoined} for assistance.`
                          : lang === 'hi'
                            ? 'आपका दान अभी सत्यापन की प्रतीक्षा में है। सत्यापन पूर्ण होते ही आधिकारिक रसीद यहाँ उपलब्ध हो जाएगी।'
                            : lang === 'mr'
                              ? 'तुमची देणगी अद्याप पडताळणीच्या प्रतीक्षेत आहे. पडताळणी पूर्ण होताच अधिकृत पावती येथे उपलब्ध होईल.'
                              : 'Your donation is currently Pending Verification. Your official receipt will be generated here once verified by our administrator.'}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
