import { ArrowLeft, CheckCircle2, MapPin, Phone } from 'lucide-react';
import { Link, useRouter } from '../context/RouterContext';
import { PROGRAMS, VERIFIED_ORG } from '../data/siteData';
import { t } from '../i18n/types';
import { UI } from '../i18n/uiStrings';
import { formatInr } from '../utils/ngoLogic';
import { PageHero } from '../components/PageHero';
import { NotFoundPage } from './NotFoundPage';

export function ProgramDetailPage({ slug }: { slug: string }) {
  const { lang } = useRouter();
  const program = PROGRAMS.find((p) => p.slug === slug);
  if (!program) return <NotFoundPage />;

  const related = PROGRAMS.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <div className="bg-white text-[#1f1f1f]">
      <PageHero
        kicker={t(program.categoryLabel, lang)}
        title={t(program.title, lang)}
        subtitle={t(program.shortDescription, lang)}
        image={program.media.src}
        imageAlt={t(program.media.alt, lang)}
        imagePosition={program.media.objectPosition}
      />

      <section className="py-[84px] lg:py-[120px]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          <Link
            to="/programs"
            className="inline-flex items-center gap-2 text-[14px] font-medium text-[#555555] hover:text-[#c85a38] transition-colors mb-10"
          >
            <ArrowLeft className="w-4 h-4" />
            {t(UI.nav.allPrograms, lang)}
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-10">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#c85a38]">
                  {lang === 'hi' ? 'कार्यक्रम का विवरण' : lang === 'mr' ? 'उपक्रमाचा तपशील' : 'SERVICE OVERVIEW'}
                </p>
                <h2 className="mt-2.5 text-[28px] sm:text-[34px] font-bold leading-[1.18]">
                  {t(program.title, lang)}
                </h2>
                <p className="mt-4 text-[16px] leading-[1.78] text-[#4a4a4a]">
                  {t(program.overview, lang)}
                </p>
              </div>

              <div className="p-7 rounded-[8px] bg-[#fbf1dc]/70 border border-[#f1c777]/45">
                <h3 className="text-[19px] font-semibold text-[#1f1f1f]">
                  {lang === 'hi' ? 'किन्हें सहायता मिलती है' : lang === 'mr' ? 'कोणासाठी ही सेवा आहे' : 'Who This Service Supports'}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.7] text-[#444444]">
                  {t(program.whoItHelps, lang)}
                </p>
              </div>

              <div>
                <h3 className="text-[22px] font-semibold text-[#1f1f1f]">
                  {lang === 'hi'
                    ? 'इस सेवा में क्या शामिल है'
                    : lang === 'mr'
                      ? 'या सेवेत काय समाविष्ट आहे'
                      : 'Key Support Elements'}
                </h3>
                <ul className="mt-5 space-y-4">
                  {program.supportIncludes.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-[15px] leading-[1.65] text-[#444444]"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#0f6d66] shrink-0 mt-0.5" />
                      <span>{t(point, lang)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Support Box */}
            <div className="lg:col-span-4 lg:col-start-9">
              <div className="rounded-[8px] border border-black/10 bg-[#faf9f6] p-7 space-y-5">
                <div className="flex items-start gap-2.5 text-[14px] text-[#444444]">
                  <MapPin className="w-4 h-4 text-[#c85a38] shrink-0 mt-1" />
                  <span>{VERIFIED_ORG.fullAddress}</span>
                </div>
                <div className="flex items-start gap-2.5 text-[14px] text-[#444444]">
                  <Phone className="w-4 h-4 text-[#c85a38] shrink-0 mt-1" />
                  <div className="space-y-1">
                    {VERIFIED_ORG.phoneContacts.map((phone) => (
                      <a
                        key={phone.telHref}
                        href={phone.telHref}
                        className="block font-semibold hover:text-[#c85a38] tabular-nums"
                      >
                        {phone.display}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="pt-5 border-t border-black/10">
                  <p className="text-[14px] text-[#555555]">
                    {lang === 'hi'
                      ? 'सुझाई गई सहयोग राशि:'
                      : lang === 'mr'
                        ? 'सुचवलेली मदत रक्कम:'
                        : 'Suggested contribution:'}{' '}
                    <strong className="text-[#1f1f1f]">{formatInr(program.suggestedAmountInr)}</strong>
                  </p>
                  <p className="mt-1 text-[12px] text-[#777777]">
                    {t(UI.home.suggestedNote, lang)}
                  </p>
                  <Link
                    to={`/donate-now?amount=${program.suggestedAmountInr}&program=${program.slug}`}
                    className="mt-4 w-full inline-flex items-center justify-center py-3.5 px-6 rounded-[4px] bg-[#c85a38] hover:bg-[#b04b2c] text-white text-[14px] font-semibold transition-colors"
                  >
                    {t(UI.nav.donateNow, lang)}
                  </Link>
                  <Link
                    to="/get-involved"
                    className="mt-3 w-full inline-flex items-center justify-center py-3 px-6 rounded-[4px] border border-black/20 hover:bg-[#1f1f1f] hover:text-white text-[#1f1f1f] text-[14px] font-medium transition-colors"
                  >
                    {t(UI.nav.becomeVolunteer, lang)}
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-20 pt-14 border-t border-black/10">
            <h3 className="text-[24px] font-bold text-[#1f1f1f]">
              {lang === 'hi' ? 'अन्य सेवाएँ' : lang === 'mr' ? 'इतर उपक्रम' : 'Other Services'}
            </h3>
            <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/programs/${rel.slug}`}
                  className="group rounded-[8px] border border-black/10 overflow-hidden bg-white hover:shadow-md transition-all"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#ece8e1]">
                    <img
                      src={rel.media.src}
                      alt={t(rel.media.alt, lang)}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${
                        rel.media.objectPosition || 'object-center'
                      }`}
                    />
                  </div>
                  <div className="p-5">
                    <h4 className="text-[18px] font-semibold group-hover:text-[#c85a38] transition-colors">
                      {t(rel.title, lang)}
                    </h4>
                    <p className="mt-1.5 text-[14px] text-[#555555] line-clamp-2">
                      {t(rel.shortDescription, lang)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
