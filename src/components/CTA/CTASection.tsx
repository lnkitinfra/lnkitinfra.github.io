import { Link } from 'react-router-dom';
import { ArrowRight, Phone, MessageSquare } from 'lucide-react';
import { SITE_INFO, buildWhatsAppUrl } from '../../data/site';

interface CTASectionProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  primaryLabel?: string;
  primaryTo?: string;
  whatsappContext?: string;
  variant?: 'navy' | 'surface';
}

export function CTASection({
  eyebrow = 'Start a Conversation',
  heading = 'Need Clear Technical Guidance for Your Business?',
  description = 'Share your current infrastructure, software workflow, or digital goals with our team. We review your requirements directly and outline a practical implementation plan.',
  primaryLabel = 'Discuss Your Requirements',
  primaryTo = '/contact-us/',
  whatsappContext = 'Hello LNK IT INFRA, I would like to discuss our business IT and digital requirements.',
  variant = 'navy',
}: CTASectionProps) {
  const isNavy = variant === 'navy';

  return (
    <section
      className={
        isNavy
          ? 'bg-navy text-white py-16 lg:py-20 border-t border-slate-800'
          : 'bg-surface text-ink py-16 lg:py-20 border-t border-slate-200'
      }
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p
              className={`text-xs font-bold uppercase tracking-widest ${
                isNavy ? 'text-cyanBrand' : 'text-primary'
              }`}
            >
              {eyebrow}
            </p>
            <h2
              className={`mt-3 font-display text-2xl font-bold sm:text-3xl lg:text-4xl ${
                isNavy ? 'text-white' : 'text-navy'
              }`}
            >
              {heading}
            </h2>
            <p
              className={`mt-4 max-w-2xl text-base leading-relaxed ${
                isNavy ? 'text-slate-300' : 'text-muted'
              }`}
            >
              {description}
            </p>
          </div>

          <div className="lg:col-span-5 lg:flex lg:flex-col lg:items-end lg:justify-center">
            <div className="flex flex-wrap gap-3">
              <Link
                to={primaryTo}
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
              >
                {primaryLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={buildWhatsAppUrl(whatsappContext)}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-lg border px-5 py-3.5 text-sm font-semibold transition-colors ${
                  isNavy
                    ? 'border-slate-600 bg-slate-900/40 text-white hover:border-cyanBrand hover:text-cyanBrand'
                    : 'border-slate-300 bg-white text-navy hover:border-navy'
                }`}
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                WhatsApp Us
              </a>
            </div>
            <div
              className={`mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm ${
                isNavy ? 'text-slate-300' : 'text-muted'
              }`}
            >
              <a
                href={SITE_INFO.phoneHref}
                className={`inline-flex items-center gap-1.5 font-medium transition-colors ${
                  isNavy ? 'hover:text-white' : 'hover:text-primary'
                }`}
              >
                <Phone className="h-4 w-4 text-cyanBrand" aria-hidden="true" />
                {SITE_INFO.phoneDisplay}
              </a>
              <a
                href={SITE_INFO.emailHref}
                className={`font-medium transition-colors ${
                  isNavy ? 'hover:text-white' : 'hover:text-primary'
                }`}
              >
                {SITE_INFO.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
