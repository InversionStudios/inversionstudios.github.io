import { useState, type FormEvent } from 'react';
import { Check, Mail } from 'lucide-react';
import { motion } from 'motion/react';

const STUDIO_EASE = [0.16, 1, 0.3, 1] as const;

interface WorkflowStep {
  id: string;
  imageSrc: string;
  imageAlt: string;
  title?: string;
  description: string;
}

const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    id: 'email-form',
    imageSrc: '/src/assets/images/how_it_works_email_form_1797352644255.jpg',
    imageAlt: 'Person typing an inquiry on a laptop at a sunlit desk',
    description: 'Email us and fill out a form of what shots you need',
  },
  {
    id: 'order-window',
    imageSrc: '/src/assets/images/how_it_works_calendar_1797352646060.jpg',
    imageAlt: 'Monthly calendar grid for scheduling a shoot window',
    title: 'Order Window',
    description: "We'll give you what time works for us",
  },
  {
    id: 'on-site-shoot',
    imageSrc: '/src/assets/images/how_it_works_cinema_lens_1797352643741.jpg',
    imageAlt: 'Cinema camera lens with warm studio rim lighting',
    title: "We'll come to your estate to take the shots",
    description:
      "We'll give you some run downs and the overall shots and give you samples",
  },
  {
    id: 'color-grading-pricing',
    imageSrc: '/src/assets/images/how_it_works_color_grading_1797352645376.jpg',
    imageAlt: 'Photographer reviewing and color grading images on a laptop',
    description:
      "Over the next 2-7 days, we'll be color grading the images and give you the price",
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

export function HowWeWorkSlide() {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="how-we-work"
      aria-labelledby="how-we-work-heading"
      className="w-full bg-gradient-to-b from-[#E3EAF7] via-[#BFD3F5] via-[62%] to-white pt-20 pb-20 sm:pt-24 sm:pb-24 lg:pt-28 lg:pb-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <motion.h2
          id="how-we-work-heading"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: STUDIO_EASE }}
          className="text-[clamp(1.75rem,2.7vw,2.45rem)] font-medium tracking-[-0.02em] leading-[1.15] text-[#111111]"
        >
          How we work
        </motion.h2>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-7">
          {WORKFLOW_STEPS.map((step, index) => (
            <motion.article
              key={step.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.08, ease: STUDIO_EASE }}
              className="group flex flex-col sm:flex-row items-stretch gap-5 rounded-xl bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.06)] transition-[transform,box-shadow] duration-250 ease-out hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(15,23,42,0.1)]"
            >
              <div className="w-full sm:w-[46%] shrink-0 overflow-hidden rounded-lg bg-slate-100 aspect-[4/3]">
                {!failedImages[step.id] ? (
                  <img
                    src={step.imageSrc}
                    alt={step.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [step.id]: true }))
                    }
                    className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-slate-100 text-xs text-slate-500 px-3 text-center">
                    {step.title ?? step.description}
                  </div>
                )}
              </div>

              <div className="flex flex-col justify-start py-1 pr-1">
                {step.title && (
                  <h3 className="text-[15px] sm:text-base font-semibold leading-[1.35] text-[#111111] mb-1.5">
                    {step.title}
                  </h3>
                )}
                <p className="text-[15px] font-normal leading-[1.48] text-[#1a1a1a]">
                  {step.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function OrderFormSlide() {
  const [email, setEmail] = useState('');
  const [selectedServices, setSelectedServices] = useState<OrderService[]>([]);
  const [quantity, setQuantity] = useState('');
  const [details, setDetails] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedOrder, setSubmittedOrder] = useState<SubmittedOrder | null>(
    null
  );

  const toggleService = (service: OrderService) => {
    setErrorMsg(null);
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service]
    );
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (selectedServices.length === 0) {
      setErrorMsg('Please select at least one service for your order.');
      return;
    }

    setErrorMsg(null);
    setSubmittedOrder({
      email: trimmedEmail,
      services: selectedServices,
      quantity: quantity.trim() || 'Not specified',
      details: details.trim() || 'None provided',
    });
  };

  const handleReset = () => {
    setSubmittedOrder(null);
    setEmail('');
    setSelectedServices([]);
    setQuantity('');
    setDetails('');
    setErrorMsg(null);
  };

  const buildMailtoHref = (order: SubmittedOrder) => {
    const subject = encodeURIComponent(
      `Quote Request - ${order.services.join(', ')}`
    );
    const body = encodeURIComponent(
      [
        `Client Email: ${order.email}`,
        `Requested Services: ${order.services.join(', ')}`,
        `Quantity / Scope: ${order.quantity}`,
        `Delivery Address & Special Requests:`,
        order.details,
      ].join('\n\n')
    );
    return `mailto:inversionstudios75@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="orders"
      aria-labelledby="orders-heading"
      className="w-full bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left Headline Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: STUDIO_EASE }}
            className="lg:col-span-5 pt-2"
          >
            <h2
              id="orders-heading"
              className="text-[clamp(1.85rem,2.9vw,2.6rem)] font-medium tracking-[-0.02em] leading-[1.14] text-[#111111] text-balance"
            >
              Ready to work with us?
            </h2>
            <p className="mt-3 max-w-[30ch] text-[15px] sm:text-base font-normal leading-[1.5] text-[#222222]">
              Fill out this form for your property and we&apos;ll send you a
              quote
            </p>
            <p className="mt-6 text-sm text-[#555555]">
              Direct inquiries:{' '}
              <a
                href="mailto:inversionstudios75@gmail.com"
                className="text-[#111111] underline decoration-black/25 underline-offset-4 hover:text-[#2E3A67] hover:decoration-[#2E3A67] transition-colors"
              >
                inversionstudios75@gmail.com
              </a>
            </p>
          </motion.div>

          {/* Right Order Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: STUDIO_EASE }}
            className="lg:col-span-7"
          >
            <div className="rounded-xl bg-[#F6F6F7] p-6 sm:p-8 lg:p-10 border border-black/[0.06]">
              <h3 className="text-xl font-medium tracking-[-0.015em] text-[#111111] mb-6">
                Order Form
              </h3>

              {submittedOrder ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: STUDIO_EASE }}
                  className="space-y-5"
                >
                  <div className="rounded-lg bg-white p-5 border border-black/[0.08]">
                    <div className="flex items-center gap-2.5 text-sm font-semibold text-[#2E3A67]">
                      <Check className="h-4 w-4 shrink-0" />
                      <span>Quote request prepared</span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#333333]">
                      Thank you! We received your selection for{' '}
                      <span className="font-medium text-[#111111]">
                        {submittedOrder.services.join(', ')}
                      </span>{' '}
                      and will reply to{' '}
                      <span className="font-medium text-[#111111]">
                        {submittedOrder.email}
                      </span>{' '}
                      with available shoot windows and pricing.
                    </p>

                    <dl className="mt-4 space-y-2 border-t border-black/[0.06] pt-4 text-xs sm:text-sm text-[#444444]">
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#666666]">Quantity / Scope</dt>
                        <dd className="font-medium text-[#111111] text-right tabular-nums">
                          {submittedOrder.quantity}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#666666]">Details</dt>
                        <dd className="font-medium text-[#111111] text-right max-w-[32ch]">
                          {submittedOrder.details}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={buildMailtoHref(submittedOrder)}
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[#0A0A0A] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#242424] whitespace-nowrap"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Send via Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-black/15 bg-white px-5 py-2.5 text-sm font-medium text-[#111111] transition-colors hover:bg-black/[0.04] cursor-pointer whitespace-nowrap"
                    >
                      New Request
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <label
                      htmlFor="order-email"
                      className="block text-xs font-medium text-[#222222] mb-1.5"
                    >
                      Email address
                    </label>
                    <input
                      id="order-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errorMsg) setErrorMsg(null);
                      }}
                      placeholder="you@example.com"
                      className="w-full min-h-[42px] rounded-md border border-black/15 bg-white px-3.5 py-2 text-sm text-[#111111] placeholder:text-slate-400 focus:border-[#2E3A67] focus:outline-none focus:ring-2 focus:ring-[#2E3A67]/15"
                    />
                  </div>

                  <div>
                    <span className="block text-xs font-medium text-[#222222] mb-2">
                      Your order
                    </span>
                    <div
                      role="group"
                      aria-label="Select photography and drone services"
                      className="space-y-2"
                    >
                      {ORDER_SERVICES.map((service) => {
                        const isSelected = selectedServices.includes(service);
                        return (
                          <button
                            key={service}
                            type="button"
                            role="checkbox"
                            aria-checked={isSelected}
                            onClick={() => toggleService(service)}
                            className={`flex w-full min-h-[42px] items-center justify-between rounded-md px-3.5 py-2 text-left text-sm transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E3A67] ${
                              isSelected
                                ? 'bg-[#2E3A67] text-white font-medium'
                                : 'bg-[#D6D7DA]/80 text-[#3F434A] hover:bg-[#CACCCF]'
                            }`}
                          >
                            <span>{service}</span>
                            {isSelected && (
                              <Check className="h-4 w-4 shrink-0 text-white" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="order-quantity"
                      className="block text-xs font-medium text-[#222222] mb-1.5"
                    >
                      Quantity
                    </label>
                    <input
                      id="order-quantity"
                      type="text"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      placeholder="e.g., 1 property, 25 photos, or 2,500 sq ft"
                      className="w-full min-h-[42px] rounded-md border border-black/15 bg-white px-3.5 py-2 text-sm text-[#111111] placeholder:text-slate-400 focus:border-[#2E3A67] focus:outline-none focus:ring-2 focus:ring-[#2E3A67]/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="order-details"
                      className="block text-xs font-medium text-[#222222] mb-1.5"
                    >
                      Delivery address and special requests
                    </label>
                    <textarea
                      id="order-details"
                      rows={3}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Property address, preferred dates, or specific shot notes"
                      className="w-full rounded-md border border-black/15 bg-white px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-slate-400 focus:border-[#2E3A67] focus:outline-none focus:ring-2 focus:ring-[#2E3A67]/15 resize-y"
                    />
                  </div>

                  {errorMsg && (
                    <p
                      role="alert"
                      className="text-xs font-medium text-red-700"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full min-h-[44px] rounded-full bg-[#0A0A0A] px-6 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#222222] active:scale-[0.99] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
                  >
                    Submit Order
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
