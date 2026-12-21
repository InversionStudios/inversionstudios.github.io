import { useState, type FormEvent } from 'react';
import { Check, Mail } from 'lucide-react';
import Footer from './Footer';
import type { PageId } from './Navbar';

const FORM_ENDPOINT =
  import.meta.env.VITE_FORM_ENDPOINT?.trim() ||
  'https://formsubmit.co/ajax/5db1e702e4332e8571ab3e7c52e561c8';

const PRIMARY_BUTTON =
  'hover-lift inline-flex min-h-[48px] shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-lg bg-accent px-5 py-3 text-sm font-medium text-white hover:bg-accent-hover active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-wait disabled:opacity-70';

const SECONDARY_BUTTON =
  'hover-lift inline-flex min-h-[48px] shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-lg border border-line-strong bg-page px-5 py-3 text-sm font-medium text-ink hover:border-accent hover:text-accent-ink active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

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
    title: 'Email your photography brief',
    description: 'Tell us the property and the shots you need.',
    filter: 'brightness(0.86) contrast(1.03) saturate(0.92)',
  },
  {
    id: 'order-window',
    imageSrc: '/assets/images/step-schedule.jpg',
    imageAlt: 'Monthly calendar grid for scheduling a photo shoot window',
    title: 'Schedule the photo shoot',
    description: 'We confirm a shoot window that works for both of us.',
    filter: 'brightness(0.66) contrast(1.05) saturate(0.92)',
  },
  {
    id: 'on-site-shoot',
    imageSrc: '/assets/images/step-shoot.jpg',
    imageAlt: 'Cinema camera lens with warm studio rim lighting',
    title: 'On-site photo shoot',
    description: 'We capture the property and collect samples as we go.',
    filter: 'brightness(1.9) contrast(0.95) saturate(1.08)',
  },
  {
    id: 'color-grading-pricing',
    imageSrc: '/assets/images/step-grading.jpg',
    imageAlt: 'Photographer reviewing and color grading images on a laptop',
    title: 'Grading and photo quote',
    description: 'Within 2–7 days we send graded samples and your price.',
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

export function HowWeWorkSlide() {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="how-we-work"
      aria-labelledby="how-we-work-heading"
      className="screen-section section-flush work-band text-ink"
    >
      <div className="wrap">
        <h2
          id="how-we-work-heading"
          className="section-heading text-ink"
        >
          How the photo shoot works
        </h2>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-5 md:grid-cols-4">
          {WORKFLOW_STEPS.map((step, index) => {
            const placement = ['at-left', 'at-right', 'at-low', 'at-left'][index];
            return (
              <article
                key={step.id}
                className="hover-lift group flex flex-col gap-3 rounded-xl border border-line bg-page p-3 shadow-[0_8px_24px_rgba(15,23,42,0.06)] sm:p-4 md:col-span-2 lg:flex-row lg:items-stretch lg:gap-5"
              >
                <div
                  className={`aspect-[4/3] w-full shrink-0 overflow-hidden rounded-lg bg-surface md:aspect-auto md:h-[140px] ${
                    index === 0 || index === 3
                      ? 'at-left'
                      : index === 1
                        ? 'at-right'
                        : ''
                  } lg:h-[170px] lg:w-[42%]`}
                >
                  {!failedImages[step.id] ? (
                    <img
                      src={step.imageSrc}
                      alt={step.imageAlt}
                      referrerPolicy="no-referrer"
                      width={900}
                      height={672}
                      style={{ filter: step.filter }}
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [step.id]: true }))
                      }
                      className="media-zoom h-full w-full object-cover object-center"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-surface px-2 text-center text-sm text-muted">
                      {step.title}
                    </div>
                  )}
                </div>

                <div className={`flex min-w-0 flex-col justify-start py-0.5 lg:flex-1 ${index === 2 ? 'at-low' : ''}`}>
                  <h3 className="mb-1.5 text-sm font-semibold leading-[1.3] text-ink sm:text-base lg:text-lg">
                    {step.title}
                  </h3>
                  <p className="text-sm font-normal leading-[1.45] text-soft sm:text-base">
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
}

export function ClosingCallFooter({
  onNavigate,
}: {
  onNavigate: (page: PageId) => void;
}) {
  const [email, setEmail] = useState('');
  const [selectedServices, setSelectedServices] = useState<OrderService[]>([]);
  const [quantity, setQuantity] = useState('');
  const [details, setDetails] = useState('');
  const [honey, setHoney] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [sentOrder, setSentOrder] = useState<SubmittedOrder | null>(null);

  const isSending = status === 'sending';

  const toggleService = (service: OrderService) => {
    setErrors((prev) => ({ ...prev, services: undefined, form: undefined }));
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service]
    );
  };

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

  const draftOrder: SubmittedOrder = {
    email: email.trim(),
    services: selectedServices,
    quantity: quantity.trim() || 'Not specified',
    details: details.trim() || 'None provided',
  };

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
      ? 'Sending your quote request.'
      : status === 'sent'
        ? 'Your quote request is sent.'
        : '';

  return (
    <footer
      id="orders"
      aria-labelledby="orders-heading"
      className="closing screen-section border-t border-line bg-page text-ink"
    >
      <div className="wrap closing-call flex flex-col">
        <div className="split-grid min-h-0 flex-1">
          <div className="split-left">
          <h2 id="orders-heading" className="section-heading text-ink">
            Request a photo quote
          </h2>
          <p className="mt-3 max-w-[32ch] text-base font-normal leading-[1.5] text-soft">
            Tell us about your property and we&apos;ll send you a quote within
            2–7 days.
          </p>
          <p className="mt-4 text-sm text-muted">
            Direct inquiries:{' '}
            <a
              href="mailto:inversionstudios75@gmail.com"
              className="text-ink underline decoration-current/30 underline-offset-4 transition-colors hover:text-accent-ink hover:decoration-accent-ink"
            >
              inversionstudios75@gmail.com
            </a>
          </p>
          <div className="mt-5 overflow-hidden rounded-xl border border-line bg-surface">
            <img
              src="/assets/gallery/breakwater-graded.jpg"
              srcSet="/assets/gallery/breakwater-graded-800.jpg 800w, /assets/gallery/breakwater-graded.jpg 1280w"
              sizes="(min-width: 1024px) 40vw, 100vw"
              alt="Color-graded sunset photograph over the stone breakwater"
              referrerPolicy="no-referrer"
              width={1280}
              height={1280}
              className="h-[170px] w-full object-cover object-center lg:h-[min(25vh,220px)]"
            />
          </div>
        </div>

        <div className="split-right rounded-xl border border-line bg-surface p-5 shadow-[0_12px_36px_rgba(15,23,42,0.07)] sm:p-6">
          <h3 className="mb-3 text-lg font-semibold tracking-[-0.01em] text-ink">
            Photography quote request
          </h3>

          {status === 'sent' && sentOrder ? (
            <div role="status" aria-live="polite" className="space-y-5">
              <div className="rounded-lg border border-line bg-page p-4">
                <div className="flex items-center gap-2.5 text-base font-semibold text-accent-ink">
                  <Check className="h-5 w-5 shrink-0" />
                  <span>Your quote request is sent</span>
                </div>
                <p className="mt-2 text-base leading-relaxed text-soft">
                  We&apos;ll reply to{' '}
                  <span className="font-medium text-ink">{sentOrder.email}</span>{' '}
                  within 2–7 days with shoot windows and pricing for{' '}
                  <span className="font-medium text-ink">
                    {sentOrder.services.join(', ')}
                  </span>
                  .
                </p>

                <dl className="mt-4 space-y-2 border-t border-line pt-4 text-sm text-soft">
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted">Quantity / scope</dt>
                    <dd className="text-right font-medium tabular-nums text-ink">
                      {sentOrder.quantity}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted">Details</dt>
                    <dd className="max-w-[32ch] text-right font-medium text-ink">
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
                  className="text-ink underline decoration-current/30 underline-offset-4 transition-colors hover:text-accent-ink hover:decoration-accent-ink"
                >
                  inversionstudios75@gmail.com
                </a>
                .
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} action={FORM_ENDPOINT} method="post" noValidate className="space-y-2">
              <p role="status" aria-live="polite" className="sr-only">
                {statusMessage}
              </p>
              <fieldset disabled={isSending} className="space-y-2">
                <legend className="sr-only">Quote request details</legend>

                <div>
                  <label
                    htmlFor="order-email"
                    className="mb-1.5 block text-sm font-medium text-soft"
                  >
                    Email address
                  </label>
                  <input
                    id="order-email"
                    name="email"
                    type="email"
                    autoComplete="email"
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
                    placeholder="you@example.com"
                    className={`min-h-[48px] w-full rounded-lg border bg-field px-3.5 py-2.5 text-base text-ink placeholder:text-muted/70 focus:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                      errors.email ? 'border-red-700' : 'border-line-strong'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="order-email-error"
                      className="mt-1.5 text-sm font-medium text-red-700 dark:text-red-400"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <span
                    id="order-services-label"
                    className="mb-2 block text-sm font-medium text-soft"
                  >
                    Services you need
                  </span>
                  <div
                    role="group"
                    aria-labelledby="order-services-label"
                    aria-describedby={
                      errors.services ? 'order-services-error' : undefined
                    }
                    className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4"
                  >
                    {ORDER_SERVICES.map((service, index) => {
                      const isSelected = selectedServices.includes(service);
                      return (
                        <label
                          key={service}
                          htmlFor={`order-service-${index}`}
                          className={`service-option relative flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-lg border px-3 py-2 text-center text-sm font-medium transition-colors duration-150 ${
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
                            onChange={() => toggleService(service)}
                            className="mr-2 h-4 w-4 shrink-0 accent-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                          />
                          <span>{service}</span>
                        </label>
                      );
                    })}
                  </div>
                  {errors.services && (
                    <p
                      id="order-services-error"
                      className="mt-1.5 text-sm font-medium text-red-700 dark:text-red-400"
                    >
                      {errors.services}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="order-quantity"
                    className="mb-1.5 block text-sm font-medium text-soft"
                  >
                    Quantity / scope
                  </label>
                  <input
                    id="order-quantity"
                    name="quantity"
                    type="text"
                    inputMode="text"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder="e.g. 1 property, 25 photos, 2,500 sq ft, or a full flythrough"
                    className="min-h-[48px] w-full rounded-lg border border-line-strong bg-field px-3.5 py-2.5 text-base text-ink placeholder:text-muted/70 focus:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  />
                </div>

                <div>
                  <label
                    htmlFor="order-details"
                    className="mb-1.5 block text-sm font-medium text-soft"
                  >
                    Property address and details
                  </label>
                  <textarea
                    id="order-details"
                    name="details"
                    rows={2}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Property address, preferred dates, or specific shot notes"
                    className="w-full resize-y rounded-lg border border-line-strong bg-field px-3.5 py-2.5 text-base text-ink placeholder:text-muted/70 focus:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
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
                  className="rounded-lg border border-red-700/30 bg-red-700/5 p-3.5 text-sm font-medium text-red-800 dark:border-red-400/30 dark:text-red-300"
                >
                  <p>{errors.form}</p>
                  <a
                    href={buildMailtoHref(draftOrder)}
                    className="mt-1 inline-block underline underline-offset-4 hover:no-underline"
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
                {isSending ? 'Sending request…' : 'Request a quote'}
              </button>

              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                <p className="text-sm text-muted">Prefer your own inbox?</p>
                <a
                  href={buildMailtoHref(draftOrder)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 self-start text-sm font-medium text-ink underline decoration-current/30 underline-offset-4 transition-colors hover:text-accent-ink hover:decoration-accent-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:self-auto"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Email this request
                </a>
              </div>
            </form>
          )}
          </div>
        </div>
      <Footer onNavigate={onNavigate} />
    </div>
    </footer>
  );
}
