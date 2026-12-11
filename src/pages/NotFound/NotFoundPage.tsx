import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SEO } from '../../components/SEO/SEO';

export function NotFoundPage() {
  return (
    <>
      <SEO
        title="Page Not Found | LNK IT INFRA"
        description="The requested page could not be found on LNK IT INFRA."
        path="/404/"
        noindex
      />
      <section className="py-20 bg-surface min-h-[60vh] flex items-center">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">404 Status</p>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-navy sm:text-4xl">
            Page Not Found
          </h1>
          <p className="mt-4 text-base text-muted">
            The URL you requested may have moved or does not exist. Use the links below to browse our services or contact our team directly.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Return Home
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/solutions/"
              className="rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-navy hover:border-navy"
            >
              IT Solutions
            </Link>
            <Link
              to="/digital-marketing/"
              className="rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-navy hover:border-navy"
            >
              Digital Marketing
            </Link>
            <Link
              to="/contact-us/"
              className="rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-navy hover:border-navy"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
