import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, Clock, MapPin, Phone, RotateCcw } from 'lucide-react';
import { CAFE_TESU_INFO, CAFE_TESU_PHOTOS } from '../data/cafeTesuData';
import {
  validateGroupEnquiry,
  type GroupEnquiryErrors,
  type GroupEnquiryInput,
} from '../utils/cafeLogic';
import { EditorialFade, StaggerHeadline } from './Reveal';

const INITIAL_ENQUIRY: GroupEnquiryInput = {
  name: '',
  email: '',
  phone: '',
  date: '',
  guests: '6',
  notes: '',
};

export function LocationView() {
  const [formData, setFormData] = useState<GroupEnquiryInput>(INITIAL_ENQUIRY);
  const [errors, setErrors] = useState<GroupEnquiryErrors>({});
  const [submittedEnquiry, setSubmittedEnquiry] = useState<GroupEnquiryInput | null>(null);

  const todayIso = new Date().toISOString().slice(0, 10);

  const handleFieldChange = (field: keyof GroupEnquiryInput, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateGroupEnquiry(formData, todayIso);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorField = Object.keys(validationErrors)[0];
      document.getElementById(`enquiry-${firstErrorField}`)?.focus();
      return;
    }

    setErrors({});
    setSubmittedEnquiry({
      ...formData,
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      notes: formData.notes?.trim() ?? '',
    });
  };

  const handleReset = () => {
    setSubmittedEnquiry(null);
    setErrors({});
  };

  return (
    <main id="main-content" tabIndex={-1} className="bg-[#F8F2E5] text-[#03090D] outline-none">
      <section className="relative w-full h-[440px] sm:h-[520px] lg:h-[600px] bg-[#03090D] overflow-hidden flex items-center justify-center text-center px-6">
        <img
          src={CAFE_TESU_PHOTOS.interiorMain.src}
          alt={CAFE_TESU_PHOTOS.interiorMain.alt}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/55" aria-hidden="true" />
        <div className="relative z-10 max-w-3xl pt-12">
          <span className="tesu-kicker text-[#F8F2E5]/90 block mb-3">Location &amp; Hours</span>
          <StaggerHeadline
            as="h1"
            text="A meeting point at Essex Farms"
            className="text-[#F8F2E5] text-[clamp(2rem,4.4vw,3.5rem)]"
          />
        </div>
        <p className="absolute bottom-4 inset-x-6 sm:inset-x-auto sm:right-6 z-10 text-center sm:text-right font-display text-[10px] tracking-[0.1em] uppercase text-[#F8F2E5]/80">
          {CAFE_TESU_PHOTOS.interiorMain.creditLabel}
        </p>
      </section>

      <section className="max-w-[1160px] mx-auto px-6 sm:px-10 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Sage Info Card */}
          <EditorialFade className="lg:col-span-7 bg-[#779580] text-[#F8F2E5] rounded-[4px] p-8 sm:p-12 flex flex-col justify-between gap-10">
            <div>
              <span className="tesu-kicker text-[#F8F2E5]/90 block mb-3">Visit Café Tesu</span>
              <h2 className="tesu-display-heading text-[#F8F2E5] text-[28px] sm:text-[36px]">
                Adchini, New Delhi
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 font-body text-[14px] leading-[1.6]">
              <div className="flex flex-col gap-2">
                <div className="inline-flex items-center gap-2 tesu-kicker text-[#F8F2E5]/90">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" /> Address
                </div>
                <p>{CAFE_TESU_INFO.address}</p>
              </div>

              <div className="flex flex-col gap-2">
                <div className="inline-flex items-center gap-2 tesu-kicker text-[#F8F2E5]/90">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" /> Opening Hours
                </div>
                <p>{CAFE_TESU_INFO.hours}</p>
                <p className="text-[#F8F2E5]/85 text-[13px]">{CAFE_TESU_INFO.hoursNote}</p>
              </div>

              <div className="flex flex-col gap-2">
                <div className="inline-flex items-center gap-2 tesu-kicker text-[#F8F2E5]/90">
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" /> Telephone
                </div>
                <a
                  href={CAFE_TESU_INFO.primaryPhoneHref}
                  className="underline underline-offset-4 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded-[2px] w-fit"
                >
                  {CAFE_TESU_INFO.phones[0]}
                </a>
                <a
                  href="tel:+919999456700"
                  className="underline underline-offset-4 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded-[2px] w-fit"
                >
                  {CAFE_TESU_INFO.phones[1]}
                </a>
              </div>

              <div className="flex flex-col gap-2">
                <div className="tesu-kicker text-[#F8F2E5]/90">Dining Details</div>
                <p>{CAFE_TESU_INFO.cuisines}</p>
                <p className="tabular-nums">{CAFE_TESU_INFO.costForTwo}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-4 border-t border-white/20">
              <a
                href={CAFE_TESU_INFO.links.reserveDistrict}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#FFFDFD] text-[#03090D] rounded-[2.5px] font-display text-[11px] uppercase tracking-[0.12em] hover:opacity-90 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Reserve on District <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={CAFE_TESU_INFO.links.directionsMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 border border-white/40 text-[#F8F2E5] rounded-[2.5px] font-display text-[11px] uppercase tracking-[0.12em] hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Get Directions <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </EditorialFade>

          {/* Verified Amenities & Google Profile */}
          <EditorialFade className="lg:col-span-5 flex flex-col justify-between gap-8 p-8 sm:p-10 border border-[#03090D]/15 rounded-[4px] bg-[#F9FBF3]">
            <div>
              <span className="tesu-kicker text-[#03090D]/60 block mb-3">Spaces &amp; Amenities</span>
              <h3 className="tesu-display-heading text-[#03090D] text-[24px] mb-6">
                Built for mornings, work &amp; evenings
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-4 font-body text-[14px] text-[#03090D]/85">
                {CAFE_TESU_INFO.amenities.map((amenity) => (
                  <li key={amenity} className="pb-2 border-b border-[#03090D]/10">
                    {amenity}
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[#03090D]/15 flex flex-col gap-3">
              <span className="tesu-kicker text-[#03090D]/60">Google Business Profile</span>
              <p className="font-body text-[13px] text-[#03090D]/80">
                Near IIT Flyover, Vijay Mandal Enclave, Sri Aurobindo Marg.
              </p>
              <a
                href={CAFE_TESU_INFO.links.googleProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-display text-[11px] uppercase tracking-[0.12em] text-[#03090D] underline underline-offset-4 hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03090D] w-fit"
              >
                Open Google Listing <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </EditorialFade>
        </div>

        {/* Group Dining & Private Seating Enquiry Form */}
        <EditorialFade className="mt-10 border border-[#03090D]/15 rounded-[4px] bg-[#F9FBF3] p-8 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div>
                <span className="tesu-kicker text-[#C2644F] block mb-3">
                  Group Bookings &amp; Private Seating
                </span>
                <h2 className="tesu-display-heading text-[#03090D] text-[26px] sm:text-[32px] mb-4">
                  Plan a table gathering
                </h2>
                <p className="font-body text-[14px] leading-[1.65] text-[#03090D]/80 mb-4">
                  Use this enquiry form to validate and prepare booking details for larger tables (4 to 40 guests) or private alcove gatherings at Essex Farms.
                </p>
                <p className="font-body text-[13px] leading-[1.6] text-[#03090D]/65">
                  Academic demonstration note: submissions validate locally in your browser and are not transmitted to Café Tesu. For live reservations, call{' '}
                  <a
                    href={CAFE_TESU_INFO.primaryPhoneHref}
                    className="underline underline-offset-2 text-[#03090D]"
                  >
                    {CAFE_TESU_INFO.phones[0]}
                  </a>{' '}
                  or book on District.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              {submittedEnquiry ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="border border-[#779580]/40 bg-[#F8F2E5] rounded-[4px] p-6 sm:p-8 flex flex-col gap-5"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-[#779580] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-[14px] uppercase tracking-[0.1em] text-[#03090D]">
                        Enquiry Details Prepared Locally
                      </h3>
                      <p className="font-body text-[13px] leading-[1.6] text-[#03090D]/80 mt-1">
                        Your group booking enquiry passed validation and was generated locally for review. No request has been sent to Café Tesu servers.
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-[#03090D]/15 font-body text-[13px]">
                    <div>
                      <dt className="tesu-kicker text-[#03090D]/55 mb-0.5">Guest Name</dt>
                      <dd className="text-[#03090D] font-medium">{submittedEnquiry.name}</dd>
                    </div>
                    <div>
                      <dt className="tesu-kicker text-[#03090D]/55 mb-0.5">Party Size</dt>
                      <dd className="text-[#03090D] font-medium tabular-nums">
                        {submittedEnquiry.guests} guests
                      </dd>
                    </div>
                    <div>
                      <dt className="tesu-kicker text-[#03090D]/55 mb-0.5">Preferred Date</dt>
                      <dd className="text-[#03090D] tabular-nums">{submittedEnquiry.date}</dd>
                    </div>
                    <div>
                      <dt className="tesu-kicker text-[#03090D]/55 mb-0.5">Contact</dt>
                      <dd className="text-[#03090D]">
                        {submittedEnquiry.phone} · {submittedEnquiry.email}
                      </dd>
                    </div>
                    {submittedEnquiry.notes && (
                      <div className="sm:col-span-2">
                        <dt className="tesu-kicker text-[#03090D]/55 mb-0.5">Notes</dt>
                        <dd className="text-[#03090D]/85">{submittedEnquiry.notes}</dd>
                      </div>
                    )}
                  </dl>

                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href={CAFE_TESU_INFO.links.reserveDistrict}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#03090D] text-[#F8F2E5] rounded-[2.5px] font-display text-[11px] uppercase tracking-[0.12em] hover:bg-[#C2644F] transition-colors"
                    >
                      Book Live on District <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#03090D]/25 text-[#03090D] rounded-[2.5px] font-display text-[11px] uppercase tracking-[0.12em] hover:bg-[#03090D]/5 transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      Edit Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form noValidate onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block font-display text-[10px] tracking-[0.12em] uppercase text-[#03090D]/75 mb-1.5"
                    >
                      Full Name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="enquiry-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={formData.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
                      placeholder="e.g. Aanya Verma"
                      className="w-full px-3.5 py-2.5 bg-[#F8F2E5] border border-[#03090D]/25 rounded-[2.5px] font-body text-[14px] text-[#03090D] placeholder:text-[#03090D]/40 focus:outline-none focus:border-[#03090D]"
                    />
                    {errors.name && (
                      <p
                        id="enquiry-name-error"
                        role="alert"
                        className="mt-1.5 font-body text-[12px] text-[#C2644F]"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-email"
                      className="block font-display text-[10px] tracking-[0.12em] uppercase text-[#03090D]/75 mb-1.5"
                    >
                      Email Address <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="enquiry-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={formData.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'enquiry-email-error' : undefined}
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-2.5 bg-[#F8F2E5] border border-[#03090D]/25 rounded-[2.5px] font-body text-[14px] text-[#03090D] placeholder:text-[#03090D]/40 focus:outline-none focus:border-[#03090D]"
                    />
                    {errors.email && (
                      <p
                        id="enquiry-email-error"
                        role="alert"
                        className="mt-1.5 font-body text-[12px] text-[#C2644F]"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block font-display text-[10px] tracking-[0.12em] uppercase text-[#03090D]/75 mb-1.5"
                    >
                      Phone Number <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="enquiry-phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      value={formData.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'enquiry-phone-error' : undefined}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full px-3.5 py-2.5 bg-[#F8F2E5] border border-[#03090D]/25 rounded-[2.5px] font-body text-[14px] text-[#03090D] placeholder:text-[#03090D]/40 focus:outline-none focus:border-[#03090D]"
                    />
                    {errors.phone && (
                      <p
                        id="enquiry-phone-error"
                        role="alert"
                        className="mt-1.5 font-body text-[12px] text-[#C2644F]"
                      >
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="enquiry-date"
                        className="block font-display text-[10px] tracking-[0.12em] uppercase text-[#03090D]/75 mb-1.5"
                      >
                        Date <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="enquiry-date"
                        name="date"
                        type="date"
                        required
                        min={todayIso}
                        value={formData.date}
                        onChange={(e) => handleFieldChange('date', e.target.value)}
                        aria-invalid={Boolean(errors.date)}
                        aria-describedby={errors.date ? 'enquiry-date-error' : undefined}
                        className="w-full px-3 py-2.5 bg-[#F8F2E5] border border-[#03090D]/25 rounded-[2.5px] font-body text-[14px] text-[#03090D] focus:outline-none focus:border-[#03090D]"
                      />
                      {errors.date && (
                        <p
                          id="enquiry-date-error"
                          role="alert"
                          className="mt-1.5 font-body text-[12px] text-[#C2644F]"
                        >
                          {errors.date}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-guests"
                        className="block font-display text-[10px] tracking-[0.12em] uppercase text-[#03090D]/75 mb-1.5"
                      >
                        Guests (4–40) <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="enquiry-guests"
                        name="guests"
                        type="number"
                        required
                        min={4}
                        max={40}
                        value={formData.guests}
                        onChange={(e) => handleFieldChange('guests', e.target.value)}
                        aria-invalid={Boolean(errors.guests)}
                        aria-describedby={errors.guests ? 'enquiry-guests-error' : undefined}
                        className="w-full px-3 py-2.5 bg-[#F8F2E5] border border-[#03090D]/25 rounded-[2.5px] font-body text-[14px] tabular-nums text-[#03090D] focus:outline-none focus:border-[#03090D]"
                      />
                      {errors.guests && (
                        <p
                          id="enquiry-guests-error"
                          role="alert"
                          className="mt-1.5 font-body text-[12px] text-[#C2644F]"
                        >
                          {errors.guests}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="enquiry-notes"
                      className="block font-display text-[10px] tracking-[0.12em] uppercase text-[#03090D]/75 mb-1.5"
                    >
                      Seating Preference or Occasion (Optional)
                    </label>
                    <textarea
                      id="enquiry-notes"
                      name="notes"
                      rows={3}
                      maxLength={400}
                      value={formData.notes ?? ''}
                      onChange={(e) => handleFieldChange('notes', e.target.value)}
                      aria-invalid={Boolean(errors.notes)}
                      aria-describedby={errors.notes ? 'enquiry-notes-error' : undefined}
                      placeholder="e.g. Botanical alcove table, quiet coffee meeting, or birthday dessert request"
                      className="w-full px-3.5 py-2.5 bg-[#F8F2E5] border border-[#03090D]/25 rounded-[2.5px] font-body text-[14px] text-[#03090D] placeholder:text-[#03090D]/40 focus:outline-none focus:border-[#03090D]"
                    />
                    {errors.notes && (
                      <p
                        id="enquiry-notes-error"
                        role="alert"
                        className="mt-1.5 font-body text-[12px] text-[#C2644F]"
                      >
                        {errors.notes}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-4 pt-1">
                    <button
                      type="submit"
                      className="px-6 py-3 bg-[#03090D] text-[#F8F2E5] rounded-[2.5px] font-display text-[11px] tracking-[0.12em] uppercase hover:bg-[#C2644F] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03090D]"
                    >
                      Prepare Enquiry Summary
                    </button>
                    <span className="font-display text-[10px] tracking-[0.1em] uppercase text-[#03090D]/55">
                      Local form validation · Not sent to external server
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </EditorialFade>
      </section>
    </main>
  );
}
