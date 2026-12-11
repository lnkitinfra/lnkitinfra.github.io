import { FormEvent, useState } from 'react';
import { LifeBuoy, MessageSquare, CheckCircle2, AlertCircle } from 'lucide-react';
import { SITE_INFO, buildWhatsAppUrl } from '../../data/site';

interface SupportRequestFormProps {
  defaultCategory?: string;
}

const SUPPORT_CATEGORIES = [
  'IT Infrastructure Checkup',
  'Software Licensing',
  'Computer Sales & Support',
  'IT Infrastructure on Rent',
  'IT AMC Services',
  'Onsite Technical Support',
  'Offsite / Remote Support',
  'Network / Server Incident',
];

const SUPPORT_METHODS = [
  'Offsite / Remote Support',
  'Onsite Engineer Visit',
  'Phone Consultation First',
  'Either Remote or Onsite',
];

export function SupportRequestForm({
  defaultCategory = 'IT Infrastructure Checkup',
}: SupportRequestFormProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState(defaultCategory);
  const [issue, setIssue] = useState('');
  const [preferredMethod, setPreferredMethod] = useState('Offsite / Remote Support');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus(null);

    const trimmedName = name.trim();
    const trimmedCompany = company.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();
    const trimmedIssue = issue.trim();

    if (!trimmedName || !trimmedPhone || !trimmedEmail || !trimmedIssue) {
      setStatus({
        ok: false,
        message: 'Please complete your name, phone number, email address, and issue description.',
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus({
        ok: false,
        message: 'Please enter a valid email address.',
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
          _subject: `IT Support Request: ${category} — ${trimmedCompany || trimmedName}`,
          _template: 'table',
          Name: trimmedName,
          Company: trimmedCompany || 'Not specified',
          Phone: trimmedPhone,
          Email: trimmedEmail,
          Support_Category: category,
          Preferred_Method: preferredMethod,
          Issue_Description: trimmedIssue,
        }),
      });

      const data = await response.json().catch(() => null);

      if (response.ok && (data?.success === 'true' || data?.success === true || response.status === 200)) {
        setStatus({
          ok: true,
          message: `Support ticket submitted to ${SITE_INFO.email}. Our technical team will contact you via ${preferredMethod.toLowerCase()}.`,
        });
        setName('');
        setCompany('');
        setPhone('');
        setEmail('');
        setIssue('');
      } else {
        setStatus({
          ok: false,
          message: `Direct ticket submission could not complete (${data?.message || 'service pending confirmation'}). Please escalate via WhatsApp or email ${SITE_INFO.email}.`,
        });
      }
    } catch {
      setStatus({
        ok: false,
        message: `Network error while submitting the support request. Please contact ${SITE_INFO.phoneDisplay} or email ${SITE_INFO.email}.`,
      });
    } finally {
      setSubmitting(false);
    }
  }

  function handleWhatsAppSupport() {
    const lines = [
      'Hello LNK IT INFRA Support,',
      `Name: ${name.trim() || 'Not provided'}`,
      `Company: ${company.trim() || 'Not provided'}`,
      `Phone: ${phone.trim() || 'Not provided'}`,
      `Email: ${email.trim() || 'Not provided'}`,
      `Category: ${category}`,
      `Preferred Method: ${preferredMethod}`,
      `Issue: ${issue.trim() || 'Requesting technical assistance'}`,
    ].join('\n');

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
          IT Support Request Form
        </h2>
        <p className="mt-1.5 text-sm text-muted">
          Log an infrastructure checkup, licensing enquiry, AMC discussion, or immediate technical support request.
        </p>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="sup-name" className="block text-xs font-semibold uppercase tracking-wide text-ink">
            Name <span className="text-red-600">*</span>
          </label>
          <input
            id="sup-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="mt-1.5 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400 focus:border-primary focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="sup-company" className="block text-xs font-semibold uppercase tracking-wide text-ink">
            Company
          </label>
          <input
            id="sup-company"
            name="company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Organization name"
            className="mt-1.5 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400 focus:border-primary focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="sup-phone" className="block text-xs font-semibold uppercase tracking-wide text-ink">
            Phone <span className="text-red-600">*</span>
          </label>
          <input
            id="sup-phone"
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
          <label htmlFor="sup-email" className="block text-xs font-semibold uppercase tracking-wide text-ink">
            Email <span className="text-red-600">*</span>
          </label>
          <input
            id="sup-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="mt-1.5 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400 focus:border-primary focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="sup-category" className="block text-xs font-semibold uppercase tracking-wide text-ink">
            Support Category
          </label>
          <select
            id="sup-category"
            name="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-ink focus:border-primary focus:outline-none"
          >
            {SUPPORT_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="sup-method" className="block text-xs font-semibold uppercase tracking-wide text-ink">
            Preferred Support Method
          </label>
          <select
            id="sup-method"
            name="preferredMethod"
            value={preferredMethod}
            onChange={(e) => setPreferredMethod(e.target.value)}
            className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-ink focus:border-primary focus:outline-none"
          >
            {SUPPORT_METHODS.map((method) => (
              <option key={method} value={method}>
                {method}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="sup-issue" className="block text-xs font-semibold uppercase tracking-wide text-ink">
            Issue Description <span className="text-red-600">*</span>
          </label>
          <textarea
            id="sup-issue"
            name="issue"
            rows={4}
            required
            value={issue}
            onChange={(e) => setIssue(e.target.value)}
            placeholder="Describe the hardware, network, software licensing, or system behavior you need assistance with..."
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
          <LifeBuoy className="h-4 w-4" aria-hidden="true" />
          {submitting ? 'Submitting Request...' : 'Submit Support Request'}
        </button>

        <button
          type="button"
          onClick={handleWhatsAppSupport}
          className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-navy transition-colors hover:border-navy"
        >
          <MessageSquare className="h-4 w-4 text-primary" aria-hidden="true" />
          Send Support Details via WhatsApp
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
