import { SEO } from '../../components/SEO/SEO';
import { Breadcrumbs } from '../../components/Breadcrumbs/Breadcrumbs';
import { SITE_INFO } from '../../data/site';

const breadcrumbs = [
  { name: 'Home', path: '/' },
  { name: 'Privacy Policy', path: '/privacy-policy/' },
];

export function PrivacyPolicyPage() {
  return (
    <>
      <SEO
        title="Privacy Policy | LNK IT INFRA"
        description="Read how LNK IT INFRA collects, handles, and protects contact enquiry and IT support request data submitted through www.lnkitinfra.in."
        path="/privacy-policy/"
        breadcrumbs={breadcrumbs}
      />

      <section className="border-b border-slate-200 bg-surface py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <p className="text-xs font-bold uppercase tracking-widest text-primary">Legal &amp; Governance</p>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-navy sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-muted">
            Effective Date: 2026 &middot; Official Website: {SITE_INFO.domain}
          </p>
        </div>
      </section>

      <article className="py-14 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8 text-base leading-relaxed text-ink">
          <section>
            <h2 className="font-display text-xl font-bold text-navy">1. Overview</h2>
            <p className="mt-2 text-muted">
              {SITE_INFO.brandName} respects the privacy of visitors, prospective clients, and business contacts accessing {SITE_INFO.domain}. This Privacy Policy explains what information is collected when you contact us through our website and how that information is used.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-navy">2. Information You Provide</h2>
            <p className="mt-2 text-muted">
              When you submit a requirement enquiry or IT support request on our website, we collect only the details you voluntarily enter in those forms, which may include:
            </p>
            <ul className="mt-3 list-disc pl-6 space-y-1.5 text-muted">
              <li>Your name and company or organization name</li>
              <li>Phone number and business email address</li>
              <li>Selected service or support category and preferred contact method</li>
              <li>Project scope or technical issue description</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-navy">3. How Information Is Used</h2>
            <p className="mt-2 text-muted">
              Submitted contact and support details are used solely to review your technical or commercial enquiry, provide requested consultations or troubleshooting assistance, prepare service proposals, and follow up directly regarding your request. We do not sell, rent, or trade contact lists to third-party brokers.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-navy">4. Form Processing &amp; External Channels</h2>
            <p className="mt-2 text-muted">
              Website enquiry and support forms transmit submitted entries via encrypted HTTPS through our configured form routing service to {SITE_INFO.email}. If you choose to initiate a conversation via WhatsApp, email link, or telephone call, those communications occur directly through your chosen service provider.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-navy">5. Technical Logs &amp; Security</h2>
            <p className="mt-2 text-muted">
              Standard web hosting and CDN infrastructure may record basic technical request metadata (such as IP address, browser user-agent, and timestamps) strictly for uptime monitoring, security protection, and abuse prevention. We apply HTTPS encryption and restrictive security headers across our web properties.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-navy">6. Data Retention &amp; Your Rights</h2>
            <p className="mt-2 text-muted">
              Enquiry correspondence is retained only as long as reasonably necessary to respond to your request, fulfill active engagements, or comply with applicable business record obligations. You may request access to, correction of, or deletion of personal contact details you submitted at any time.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-navy">7. Contact Regarding Privacy</h2>
            <p className="mt-2 text-muted">
              For any privacy-related questions or requests to update or remove contact records, please contact {SITE_INFO.brandName} directly:
            </p>
            <ul className="mt-3 space-y-1 text-muted">
              <li>
                Email:{' '}
                <a href={SITE_INFO.emailHref} className="font-semibold text-primary hover:underline">
                  {SITE_INFO.email}
                </a>
              </li>
              <li>
                Phone:{' '}
                <a href={SITE_INFO.phoneHref} className="font-semibold text-primary hover:underline">
                  {SITE_INFO.phoneDisplay}
                </a>
              </li>
              <li>Website: {SITE_INFO.domain}</li>
            </ul>
          </section>
        </div>
      </article>
    </>
  );
}
