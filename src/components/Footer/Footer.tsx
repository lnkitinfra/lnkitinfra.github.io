import { Link } from 'react-router-dom';
import { Phone, Mail, Globe, MapPin } from 'lucide-react';
import { FOOTER_COLUMNS } from '../../data/navigation';
import { SITE_INFO, SERVICE_COVERAGE } from '../../data/site';

export function Footer() {
  const year = 2026;

  return (
    <footer className="bg-navy text-slate-300 border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand summary */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block bg-white rounded-md px-3 py-1.5">
              <img
                src={SITE_INFO.logoWebpPath}
                srcSet={SITE_INFO.logoWebpSrcSet}
                sizes="140px"
                alt="LNK IT INFRA"
                width={140}
                height={32}
                loading="lazy"
                decoding="async"
                className="h-8 w-auto object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed text-slate-300 max-w-sm">
              LNK IT INFRA provides practical IT infrastructure, network security, business automation, software customization, website development, and structured digital marketing services.
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={SITE_INFO.phoneHref}
                  className="inline-flex items-center gap-2 text-white hover:text-cyanBrand transition-colors"
                >
                  <Phone className="h-4 w-4 text-cyanBrand" aria-hidden="true" />
                  {SITE_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={SITE_INFO.emailHref}
                  className="inline-flex items-center gap-2 text-slate-200 hover:text-cyanBrand transition-colors"
                >
                  <Mail className="h-4 w-4 text-cyanBrand" aria-hidden="true" />
                  {SITE_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={SITE_INFO.domain}
                  className="inline-flex items-center gap-2 text-slate-300 hover:text-cyanBrand transition-colors"
                >
                  <Globe className="h-4 w-4 text-cyanBrand" aria-hidden="true" />
                  www.lnkitinfra.in
                </a>
              </li>
              <li className="flex items-start gap-2 text-slate-300">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyanBrand" aria-hidden="true" />
                <span>{SERVICE_COVERAGE.summary}</span>
              </li>
            </ul>
          </div>

          {/* IT Solutions */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              IT Solutions
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_COLUMNS.solutions.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Digital Marketing & Web */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Marketing &amp; Web
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_COLUMNS.marketingAndWeb.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products, Support & Company */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Support &amp; Company
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_COLUMNS.productsAndSupport.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
              {FOOTER_COLUMNS.company.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-slate-800 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} {SITE_INFO.brandName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy-policy/" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/contact-us/" className="hover:text-white transition-colors">
              Contact Us
            </Link>
            <a
              href={SITE_INFO.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Instagram
            </a>
            <a
              href={SITE_INFO.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              YouTube
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
