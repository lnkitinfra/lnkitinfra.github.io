import { FormEvent, useState } from 'react';
import { Send, MessageSquare, CheckCircle2, AlertCircle } from 'lucide-react';
import { SITE_INFO, buildWhatsAppUrl } from '../../data/site';

interface EnquiryFormProps {
  defaultService?: string;
}

const SERVICE_OPTIONS = [
  'IT Infrastructure & Networking',
  'IT Security & Firewall Solutions',
  'Structured LAN Cabling & Server Setup',
  'CCTV & Biometric Attendance',
  'Business Automation & Software',
  'Digital Marketing (SEO / Ads / GEO / AIO)',
  'Website Design & Development',
  'Products & Hardware Procurement',
  'IT AMC & Technical Support',
  'General Business Enquiry',
];

export function EnquiryForm({ defaultService = 'General Business Enquiry' }: EnquiryFormProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(defaultService);
  const [details, setDetails] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus(null);

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();
    const trimmedDetails = details.trim();

    if (!trimmedName || !trimmedPhone || !trimmedDetails) {
      setStatus({
        ok: false,
        message: 'Please enter your name, contact number, and requirement details.',
      });
      return;
    }

    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus({
        ok: false,
        message: 'Please enter a valid email address or leave the field blank.',
      });
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch(SITE_INFO.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `Business Enquiry: ${trimmedName} — ${service}`,
          _template: 'table',
          Name: trimmedName,
          Company: company.trim() || 'Not specified',
          Phone: trimmedPhone,
          Email: trimmedEmail || 'Not specified',
          Service: service,
          Requirements: trimmedDetails,
        }),
      });

      const data = await response.json().catch(() => null);

      if (response.ok && (data?.success === 'true' || data?.success === true || response.status === 200)) {
        setStatus({
          ok: true,
          message: `Your enquiry has been forwarded to ${SITE_INFO.email}. Our team will review your requirements and get in touch shortly.`,
        });
        setName('');
        setCompany('');
        setPhone('');
        setEmail('');
        setDetails('');
      } else {
        setStatus({
          ok: false,
          message: `We could not deliver your form directly right now (${data?.message || 'service pending confirmation'}). Please use "Send via WhatsApp" or email ${SITE_INFO.email} directly.`,
        });
      }
    } catch {
      setStatus({
        ok: false,
        message: `Network error while submitting the form. Please send via WhatsApp or email ${SITE_INFO.email} directly.`,
      });
    } finally {
      setSubmitting(false);
    }
  }

  function handleWhatsAppFallback() {
    const lines = [
      'Hello LNK IT INFRA,',
      `Name: ${name.trim() || 'Not provided'}`,
      company.trim() ? `Company: ${company.trim()}` : '',
      `Phone: ${phone.trim() || 'Not provided'}`,
      email.trim() ? `Email: ${email.trim()}` : '',
      `Service Area: ${service}`,
      `Requirements: ${details.trim() || 'Requesting consultation'}`,
    ]
      .filter(Boolean)
      .join('\n');

    window.open(buildWhatsAppUrl(lines), '_blank', 'noopener,noreferrer');
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8"
    >
      <div className="border-b border-slate-100 pb-5">
        <h2 className="font-display text-xl font-bold text-navy sm:text-2xl">
          Send Your Requirement
        </h2>
        <p className="mt-1.5 text-sm text-muted">
          Enquiries are routed to <span className="font-medium text-ink">{SITE_INFO.email}</span>. You can also initiate the conversation via WhatsApp.
        </p>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="enq-name" className="block text-xs font-semibold uppercase tracking-wide text-ink">
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="enq-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="mt-1.5 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400 focus:border-primary focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="enq-company" className="block text-xs font-semibold uppercase tracking-wide text-ink">
            Company / Organization
          </label>
          <input
            id="enq-company"
            name="company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Company name"
            className="mt-1.5 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400 focus:border-primary focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="enq-phone" className="block text-xs font-semibold uppercase tracking-wide text-ink">
            Phone / WhatsApp <span className="text-red-600">*</span>
          </label>
          <input
            id="enq-phone"
            name="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98..."
            className="mt-1.5 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400 focus:border-primary focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="enq-email" className="block text-xs font-semibold uppercase tracking-wide text-ink">
            Business Email
          </label>
          <input
            id="enq-email"
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="mt-1.5 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400 focus:border-primary focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="enq-service" className="block text-xs font-semibold uppercase tracking-wide text-ink">
            Primary Requirement Area
          </label>
          <select
            id="enq-service"
            name="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-ink focus:border-primary focus:outline-none"
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="enq-details" className="block text-xs font-semibold uppercase tracking-wide text-ink">
            Project Scope &amp; Details <span className="text-red-600">*</span>
          </label>
          <textarea
            id="enq-details"
            name="details"
            rows={4}
            required
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="Share team size, current setup, target timeline, or existing website URL..."
            className="mt-1.5 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400 focus:border-primary focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          {submitting ? 'Submitting...' : 'Submit Enquiry'}
        </button>

        <button
          type="button"
          onClick={handleWhatsAppFallback}
          className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-navy transition-colors hover:border-navy"
        >
          <MessageSquare className="h-4 w-4 text-primary" aria-hidden="true" />
          Send via WhatsApp
        </button>
      </div>

      {status && (
        <div
          role={status.ok ? 'status' : 'alert'}
          className={`mt-5 flex items-start gap-3 rounded-md border p-4 text-sm ${
            status.ok
              ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
              : 'border-red-200 bg-red-50 text-red-900'
          }`}
        >
          {status.ok ? (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
          ) : (
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
          )}
          <span>{status.message}</span>
        </div>
      )}
    </form>
  );
}
