import { Link } from 'react-router-dom';
import { Phone, Mail, Globe, MapPin, MessageSquare, LifeBuoy } from 'lucide-react';
import { SEO } from '../../components/SEO/SEO';
import { Breadcrumbs } from '../../components/Breadcrumbs/Breadcrumbs';
import { EnquiryForm } from '../../components/Forms/EnquiryForm';
import { SITE_INFO, SERVICE_COVERAGE, buildWhatsAppUrl } from '../../data/site';

const breadcrumbs = [
  { name: 'Home', path: '/' },
  { name: 'Contact Us', path: '/contact-us/' },
];

export function ContactPage() {
  return (
    <>
      <SEO
        title="Contact LNK IT INFRA | Pune, Maharashtra & All India"
        description="Contact LNK IT INFRA at +91 7796852335 or enquiry@lnkitinfra.in for IT infrastructure, business automation, software, website development, and digital marketing in Pune, Maharashtra, Gujarat, Karnataka, Telangana, Andhra Pradesh & India."
        path="/contact-us/"
        breadcrumbs={breadcrumbs}
      />

      <section className="border-b border-slate-200 bg-surface py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <p className="text-xs font-bold uppercase tracking-widest text-primary">Contact Us</p>
          <h1 className="mt-2 max-w-3xl font-display text-3xl font-extrabold text-navy sm:text-4xl lg:text-5xl">
            Discuss Your Business Requirements
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Share details about your office IT setup, automation goals, website project, or marketing scope. Our team reviews every enquiry directly.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-16 bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Direct Contact Details */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="rounded-lg border border-slate-200 bg-surface p-6 sm:p-7">
              <h2 className="font-display text-xl font-bold text-navy">Official Contact Details</h2>
              <p className="mt-2 text-sm text-muted">
                Reach us directly by phone, email, or WhatsApp during business hours, or send the project requirement form.
              </p>

              <dl className="mt-6 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Phone</dt>
                    <dd className="mt-0.5">
                      <a href={SITE_INFO.phoneHref} className="font-semibold text-navy hover:text-primary">
                        {SITE_INFO.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Email</dt>
                    <dd className="mt-0.5">
                      <a href={SITE_INFO.emailHref} className="font-semibold text-navy hover:text-primary">
                        {SITE_INFO.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Globe className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Website</dt>
                    <dd className="mt-0.5">
                      <a href={SITE_INFO.domain} className="font-semibold text-navy hover:text-primary">
                        https://www.lnkitinfra.in
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Service Coverage</dt>
                    <dd className="mt-0.5 font-medium text-ink">
                      {SERVICE_COVERAGE.summary}
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-6 pt-5 border-t border-slate-200">
                <a
                  href={buildWhatsAppUrl('Hello LNK IT INFRA, I would like to discuss a requirement with your team.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-navy px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary"
                >
                  <MessageSquare className="h-4 w-4 text-cyanBrand" aria-hidden="true" />
                  Chat on WhatsApp ({SITE_INFO.phoneDisplay})
                </a>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-6">
              <div className="flex items-start gap-3">
                <LifeBuoy className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-base font-bold text-navy">
                    Looking for Technical IT Support?
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    Use our dedicated IT Support Request Form to specify support category, affected systems, and onsite or remote preference.
                  </p>
                  <Link
                    to="/it-support/#support-request-form"
                    className="mt-3 inline-block text-sm font-semibold text-primary hover:underline"
                  >
                    Go to IT Support Request Form →
                  </Link>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Enquiry Form */}
          <div className="lg:col-span-7">
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
