import { memo, useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Loader2, Mail } from 'lucide-react';

const FORM_ENDPOINT =
  import.meta.env.VITE_FORM_ENDPOINT?.trim() ||
  'https://formsubmit.co/ajax/5db1e702e4332e8571ab3e7c52e561c8';

const PRIMARY_BUTTON =
  'hover-lift inline-flex min-h-[52px] shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white hover:bg-accent-hover active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-wait disabled:opacity-70';

const SECONDARY_BUTTON =
  'hover-lift inline-flex min-h-[52px] shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-full border border-line-strong bg-page px-6 py-3 text-sm font-semibold text-ink hover:border-accent hover:text-accent-ink active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

const FIELD_CLASS =
  'min-h-[50px] w-full rounded-xl border bg-page px-4 py-2.5 text-base text-ink transition-colors placeholder:text-muted/70 focus:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

const FIELD_LABEL_CLASS =
  'mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-muted';

interface WorkflowStep {
  id: string;
  imageSrc: string;
  imageAlt: string;
  title: string;
  description: string;
  filter: string;
}

const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    id: 'email-form',
    imageSrc: '/assets/images/step-email.jpg',
    imageAlt: 'Person typing a photography inquiry on a laptop at a sunlit desk',
    title: 'Email Your Photography Brief',
    description: 'Share the property and the shots you need.',
    filter: 'brightness(0.86) contrast(1.03) saturate(0.92)',
  },
  {
    id: 'order-window',
    imageSrc: '/assets/images/step-schedule.jpg',
    imageAlt: 'Monthly calendar grid for scheduling a photo shoot window',
    title: 'Schedule the Photo Shoot',
    description: 'You confirm a shoot window that works for your schedule.',
    filter: 'brightness(0.66) contrast(1.05) saturate(0.92)',
  },
  {
    id: 'on-site-shoot',
    imageSrc: '/assets/images/step-shoot.jpg',
    imageAlt: 'Cinema camera lens with warm studio rim lighting',
    title: 'On-Site Photo Shoot',
    description: 'The shoot captures the property and collects samples as you go.',
    filter: 'brightness(1.35) contrast(1.02) saturate(0.78) sepia(0.18)',
  },
  {
    id: 'color-grading-pricing',
    imageSrc: '/assets/images/step-grading.jpg',
    imageAlt: 'Photographer reviewing and color grading images on a laptop',
    title: 'Grading and Photo Quote',
    description: 'Within 2–7 days you get graded samples and your price.',
    filter: 'brightness(1.02) contrast(1.02) saturate(0.94)',
  },
];

const ORDER_SERVICES = [
  'Photography',
  'Overhead drone shots',
  'Cinematic flythroughs',
  '3D scanning',
] as const;

type OrderService = (typeof ORDER_SERVICES)[number];

interface SubmittedOrder {
  email: string;
  services: OrderService[];
  quantity: string;
  details: string;
}

interface FormErrors {
  email?: string;
  services?: string;
  form?: string;
}

type SubmitStatus = 'idle' | 'sending' | 'sent';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const buildMailtoHref = (order: SubmittedOrder) => {
  const subject = encodeURIComponent(
    `Quote request: ${order.services.join(', ') || 'Real estate photography'}`
  );
  const body = encodeURIComponent(
    [
      `Reply email: ${order.email}`,
      `Services: ${order.services.join(', ') || 'Not chosen yet'}`,
      `Quantity / scope: ${order.quantity}`,
      'Property address and details:',
      order.details,
    ].join('\n\n')
  );
  return `mailto:inversionstudios75@gmail.com?subject=${subject}&body=${body}`;
};

export const HowWeWorkSlide = memo(function HowWeWorkSlide() {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="how-we-work"
      aria-labelledby="how-we-work-heading"
      className="screen-section section-flush work-band text-white"
    >
      <div className="wrap">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow mb-4 text-[#e0a783]">Process</p>
            <h2 id="how-we-work-heading" className="section-heading text-white">
              How the Photo Shoot Works
            </h2>
          </div>
          <p className="hidden max-w-[36ch] text-sm leading-[1.55] text-white/60 lg:block">
            From the first email to the final gallery, here is what happens.
            Every image gets graded by hand.
          </p>
        </div>

        <div className="how-grid mt-5 grid grid-cols-1 gap-7 sm:mt-6 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4 lg:gap-5">
          {WORKFLOW_STEPS.map((step, index) => {
            const stepNumber = String(index + 1).padStart(2, '0');
            return (
              <article
                key={step.id}
                className="group flex min-w-0 flex-col"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#101a27] sm:aspect-[4/5]">
                  {!failedImages[step.id] ? (
                    <img
                      src={step.imageSrc}
                      alt={step.imageAlt}
                      referrerPolicy="no-referrer"
                      width={900}
                      height={672}
                      loading="lazy"
                      decoding="async"
                      style={{ filter: step.filter }}
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [step.id]: true }))
                      }
                      className="media-zoom h-full w-full object-cover object-center"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#101a27] px-3 text-center text-sm text-white/60">
                      {step.title}
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1017]/90 via-[#0b1017]/10 to-transparent"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute left-4 top-3 font-display text-[clamp(2.6rem,3.2vw,3.3rem)] leading-none text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.5)]"
                  >
                    {stepNumber}
                  </span>
                </div>

                <div className="mt-4 min-w-0">
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#e0a783]">
                    Step {stepNumber}
                  </p>
                  <h3 className="mt-2 font-display text-[clamp(1.45rem,1.8vw,1.8rem)] font-normal leading-[1.03] tracking-[-0.01em] text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-pretty text-sm leading-[1.55] text-white/60">
                    {step.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
});

export const ClosingCallFooter = memo(function ClosingCallFooter() {
  const [email, setEmail] = useState('');
  const [selectedServices, setSelectedServices] = useState<OrderService[]>([]);
  const [quantity, setQuantity] = useState('');
  const [details, setDetails] = useState('');
  const [honey, setHoney] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [sentOrder, setSentOrder] = useState<SubmittedOrder | null>(null);
  const successRef = useRef<HTMLDivElement | null>(null);

  const isSending = status === 'sending';
  const isDirty = Boolean(
    email.trim() || selectedServices.length > 0 || quantity.trim() || details.trim()
  );

  useEffect(() => {
    if (status === 'sent') {
      successRef.current?.focus();
    }
  }, [status]);

  useEffect(() => {
    if (!isDirty || status === 'sent') return;
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isDirty, status]);

  const toggleService = (service: OrderService) => {
    setErrors((prev) => ({ ...prev, services: undefined, form: undefined }));
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service]
    );
  };

  const draftOrder: SubmittedOrder = {
    email: email.trim(),
    services: selectedServices,
    quantity: quantity.trim() || 'Not specified',
    details: details.trim() || 'None provided',
  };
  const mailtoHref = buildMailtoHref(draftOrder);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSending) return;

    const formData = new FormData(e.currentTarget);
    const submittedServices = selectedServices.length
      ? selectedServices
      : ORDER_SERVICES.filter((service) => formData.getAll('services').includes(service));
    const trimmedEmail = String(formData.get('email') || email).trim();
    const submittedOrder: SubmittedOrder = {
      email: trimmedEmail,
      services: submittedServices,
      quantity: String(formData.get('quantity') || quantity).trim() || 'Not specified',
      details: String(formData.get('details') || details).trim() || 'None provided',
    };
    const nextErrors: FormErrors = {};
    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = 'Enter an email address like name@example.com so we can reply.';
    }
    if (submittedServices.length === 0) {
      nextErrors.services = 'Choose at least one service so we know what to quote.';
    }
    if (nextErrors.email || nextErrors.services) {
      setErrors(nextErrors);
      requestAnimationFrame(() => {
        if (nextErrors.email) {
          document.getElementById('order-email')?.focus();
        } else {
          document.getElementById('order-service-0')?.focus();
        }
      });
      return;
    }

    setErrors({});
    setStatus('sending');

    const payload = {
      _subject: `Quote request: ${submittedServices.join(', ')}`,
      _template: 'table',
      _captcha: 'false',
      _replyto: trimmedEmail,
      _honey: String(formData.get('_honey') || honey),
      Email: trimmedEmail,
      Services: submittedServices.join(', '),
      'Quantity / Scope': submittedOrder.quantity,
      'Property address & details': submittedOrder.details,
    };

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });
      const data: { success?: boolean | string; message?: string } | null =
        await response.json().catch(() => null);
      const accepted =
        response.ok &&
        (data?.success === true ||
          data?.success === 'true' ||
          data?.success === 'True');

      if (!accepted) {
        throw new Error(data?.message || `Request failed with ${response.status}`);
      }

      setSentOrder(submittedOrder);
      setStatus('sent');
    } catch {
      setStatus('idle');
      setErrors({
        form: "We couldn't send the request just now. Try again, or send it from your email app.",
      });
    }
  };

  const handleReset = () => {
    setSentOrder(null);
    setEmail('');
    setSelectedServices([]);
    setQuantity('');
    setDetails('');
    setHoney('');
    setErrors({});
    setStatus('idle');
  };

  const statusMessage =
    status === 'sending'
      ? 'Sending your quote request…'
      : status === 'sent'
        ? 'Your quote request went through.'
        : '';

  return (
    <section
      id="orders"
      aria-labelledby="orders-heading"
      className="orders-section screen-section closing border-t border-line bg-page text-ink"
    >
      <div className="wrap closing-call flex flex-col">
        <div className="split-grid min-h-0 flex-1">
          <div className="split-left orders-intro flex flex-col">
            <div>
              <p className="eyebrow mb-4">Get a quote</p>
              <h2 id="orders-heading" className="section-heading text-ink">
                Request a Photo Quote
              </h2>
              <p className="mt-4 max-w-[34ch] text-base font-normal leading-[1.6] text-soft">
                Share your property details and you&apos;ll get a quote within
                2–7 days.
              </p>
            </div>

            <div className="mt-8 border-t border-line pt-6 md:mt-auto">
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-muted">
                Typical reply
              </p>
              <p className="mt-2 font-display text-[clamp(3.25rem,5vw,4.75rem)] font-normal leading-[0.85] tracking-[-0.015em] text-ink">
                2–7 <span className="italic text-copper">days</span>
              </p>
              <p className="mt-5 text-sm text-muted">
                Direct inquiries:{' '}
                <a
                  href="mailto:inversionstudios75@gmail.com"
                  translate="no"
                  className="break-all font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent-ink hover:decoration-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  inversionstudios75@gmail.com
                </a>
              </p>
            </div>
          </div>

          <div className="split-right orders-form-card rounded-[1.75rem] border border-line bg-field p-5 shadow-[0_24px_60px_rgba(20,25,31,0.08)] sm:p-7 lg:p-8">
            <h3 className="mb-5 font-display text-[clamp(1.85rem,2.4vw,2.35rem)] font-normal leading-none tracking-[-0.012em] text-ink">
              Photography Quote Request
            </h3>

            {status === 'sent' && sentOrder ? (
              <div
                ref={successRef}
                tabIndex={-1}
                role="status"
                aria-live="polite"
                className="space-y-5"
              >
                <div className="rounded-2xl border border-line bg-page p-5">
                  <div className="flex items-center gap-2.5 text-base font-semibold text-accent-ink">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-white">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                    <span>Your quote request went through</span>
                  </div>
                  <p className="mt-3 break-words text-base leading-relaxed text-soft">
                    You&apos;ll get a reply at{' '}
                    <span className="font-medium break-all text-ink">
                      {sentOrder.email}
                    </span>{' '}
                    within 2–7 days with shoot windows and pricing for{' '}
                    <span className="font-medium break-words text-ink">
                      {sentOrder.services.join(', ')}
                    </span>
                    .
                  </p>

                  <dl className="mt-4 space-y-2 border-t border-line pt-4 text-sm text-soft">
                    <div className="flex justify-between gap-4">
                      <dt className="shrink-0 text-muted">Quantity / Scope</dt>
                      <dd className="min-w-0 break-words text-right font-medium tabular-nums text-ink">
                        {sentOrder.quantity}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="shrink-0 text-muted">Details</dt>
                      <dd className="min-w-0 max-w-[32ch] break-words text-right font-medium text-ink">
                        {sentOrder.details}
                      </dd>
                    </div>
                  </dl>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className={`${SECONDARY_BUTTON} w-full sm:w-auto`}
                >
                  Send another request
                </button>

                <p className="text-sm text-muted">
                  Need to add something? Email{' '}
                  <a
                    href="mailto:inversionstudios75@gmail.com"
                    translate="no"
                    className="font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent-ink hover:decoration-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    inversionstudios75@gmail.com
                  </a>
                  .
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                action={FORM_ENDPOINT}
                method="post"
                noValidate
                className="space-y-3.5"
              >
                <p role="status" aria-live="polite" className="sr-only">
                  {statusMessage}
                </p>
                <fieldset disabled={isSending} className="space-y-3.5">
                  <legend className="sr-only">Quote Request Details</legend>

                  <div>
                    <label htmlFor="order-email" className={FIELD_LABEL_CLASS}>
                      Email address
                    </label>
                    <input
                      id="order-email"
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      spellCheck={false}
                      required
                      value={email}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? 'order-email-error' : undefined
                      }
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email || errors.form) {
                          setErrors((prev) => ({
                            ...prev,
                            email: undefined,
                            form: undefined,
                          }));
                        }
                      }}
                      placeholder="name@example.com"
                      className={`${FIELD_CLASS} ${
                        errors.email ? 'border-red-700' : 'border-line-strong'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="order-email-error"
                        role="alert"
                        className="mt-1.5 text-sm font-medium text-red-700 dark:text-red-400"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <span
                      id="order-services-label"
                      className={FIELD_LABEL_CLASS}
                    >
                      Services you need
                    </span>
                    <div
                      role="group"
                      aria-labelledby="order-services-label"
                      aria-describedby={
                        errors.services ? 'order-services-error' : undefined
                      }
                      className="grid grid-cols-1 gap-2 sm:grid-cols-2"
                    >
                      {ORDER_SERVICES.map((service, index) => {
                        const isSelected = selectedServices.includes(service);
                        return (
                          <label
                            key={service}
                            htmlFor={`order-service-${index}`}
                            className={`service-option relative flex min-h-[48px] w-full cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition-colors duration-150 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent ${
                              isSelected
                                ? 'border-accent bg-accent text-white hover:bg-accent-hover'
                                : 'border-line-strong bg-page text-ink hover:border-accent hover:text-accent-ink'
                            }`}
                          >
                            <input
                              id={`order-service-${index}`}
                              type="checkbox"
                              name="services"
                              value={service}
                              checked={isSelected}
                              required={index === 0}
                              aria-invalid={Boolean(errors.services)}
                              aria-describedby={
                                errors.services
                                  ? 'order-services-error'
                                  : undefined
                              }
                              onChange={() => toggleService(service)}
                              className="peer sr-only"
                            />
                            <span
                              aria-hidden="true"
                              className={`inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[5px] border transition-colors ${
                                isSelected
                                  ? 'border-white/70 bg-white/15'
                                  : 'border-line-strong bg-field'
                              }`}
                            >
                              {isSelected && (
                                <Check
                                  className="h-3 w-3"
                                  strokeWidth={3}
                                  aria-hidden="true"
                                />
                              )}
                            </span>
                            <span>{service}</span>
                          </label>
                        );
                      })}
                    </div>
                    {errors.services && (
                      <p
                        id="order-services-error"
                        role="alert"
                        className="mt-1.5 text-sm font-medium text-red-700 dark:text-red-400"
                      >
                        {errors.services}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="order-quantity"
                      className={FIELD_LABEL_CLASS}
                    >
                      Quantity / scope
                    </label>
                    <input
                      id="order-quantity"
                      name="quantity"
                      type="text"
                      autoComplete="off"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      placeholder="1 property, 25 photos, 2,500 sq ft, or a full flythrough…"
                      className={`${FIELD_CLASS} border-line-strong`}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="order-details"
                      className={FIELD_LABEL_CLASS}
                    >
                      Property address and details
                    </label>
                    <textarea
                      id="order-details"
                      name="details"
                      rows={2}
                      autoComplete="off"
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Property address, preferred dates, or specific shot notes…"
                      className={`${FIELD_CLASS} resize-y border-line-strong`}
                    />
                  </div>

                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="order-honey">Leave this empty</label>
                    <input
                      id="order-honey"
                      name="_honey"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honey}
                      onChange={(e) => setHoney(e.target.value)}
                    />
                  </div>
                </fieldset>

                {errors.form && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-700/30 bg-red-700/5 p-3.5 text-sm font-medium text-red-800 dark:border-red-400/30 dark:text-red-300"
                  >
                    <p>{errors.form}</p>
                    <a
                      href={mailtoHref}
                      className="mt-1 inline-block underline underline-offset-4 hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      Send it from your email app
                    </a>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSending}
                  className={`${PRIMARY_BUTTON} w-full`}
                >
                  {isSending && (
                    <Loader2
                      className="mr-2 h-4 w-4 animate-spin motion-reduce:animate-none"
                      aria-hidden="true"
                    />
                  )}
                  {isSending ? 'Sending request…' : 'Request a quote'}
                  {!isSending && (
                    <ArrowUpRight
                      className="ml-1.5 h-4 w-4"
                      aria-hidden="true"
                    />
                  )}
                </button>

                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                  <p className="text-sm text-muted">Prefer your own inbox?</p>
                  <a
                    href={mailtoHref}
                    className="inline-flex min-h-[44px] items-center gap-1.5 self-start text-sm font-semibold text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent-ink hover:decoration-accent-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:self-auto"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Email this request
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
});
