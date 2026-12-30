import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, Phone, Mail, ArrowRight } from 'lucide-react';
import { HEADER_GROUPS, DIRECT_NAV_LINKS } from '../../data/navigation';
import { SITE_INFO } from '../../data/site';

export function Header() {
  const { pathname } = useLocation();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const isPathActive = (path: string) =>
    path === '/' ? pathname === '/' : pathname.startsWith(path);

  return (
    <header ref={headerRef} className="sticky top-0 z-50 border-b border-slate-200 bg-white">
      {/* Top corporate utility bar */}
      <div className="bg-navy text-slate-200 text-xs">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
          <p className="hidden sm:block text-slate-300">
            Enterprise IT Infrastructure, Automation, Web Development &amp; Digital Marketing
          </p>
          <div className="flex w-full items-center justify-between gap-4 sm:w-auto sm:justify-end">
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 font-medium text-white hover:text-cyanBrand transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-cyanBrand" aria-hidden="true" />
              {SITE_INFO.phoneDisplay}
            </a>
            <a
              href={SITE_INFO.emailHref}
              className="inline-flex items-center gap-1.5 font-medium text-slate-200 hover:text-cyanBrand transition-colors"
            >
              <Mail className="h-3.5 w-3.5 text-cyanBrand" aria-hidden="true" />
              {SITE_INFO.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 xl:gap-4 px-4 sm:px-6 lg:px-5 xl:px-8">
        <Link
          to="/"
          className="flex items-center gap-3 shrink-0"
          aria-label="LNK IT INFRA Home"
        >
          <img
            src={SITE_INFO.logoWebpPath}
            srcSet={SITE_INFO.logoWebpSrcSet}
            sizes="(min-width: 1280px) 144px, 110px"
            alt="LNK IT INFRA logo"
            width={152}
            height={36}
            decoding="async"
            className="h-6 xl:h-8 w-auto object-contain"
          />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex lg:items-center lg:gap-0.5 xl:gap-1">
          {HEADER_GROUPS.map((group) => {
            const isOpen = openDropdown === group.label;
            const active = isPathActive(group.path);
            return (
              <div
                key={group.label}
                className="relative shrink-0"
                onMouseEnter={() => setOpenDropdown(group.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  onClick={() => setOpenDropdown(isOpen ? null : group.label)}
                  className={`inline-flex items-center gap-0.5 xl:gap-1 whitespace-nowrap rounded-md px-1.5 xl:px-2.5 py-2 text-xs xl:text-[13px] font-medium transition-colors ${
                    active || isOpen
                      ? 'text-primary bg-surface'
                      : 'text-ink hover:text-primary hover:bg-surface/60'
                  }`}
                >
                  <span>{group.label}</span>
                  <ChevronDown
                    className={`h-3 w-3 xl:h-3.5 xl:w-3.5 shrink-0 transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div className="absolute left-0 top-full pt-1.5 z-50">
                    <div
                      className={`rounded-lg border border-slate-200 bg-white p-5 shadow-lg ${
                        group.items.length > 8 ? 'w-[600px]' : 'w-[340px]'
                      }`}
                    >
                      <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-2.5">
                        <div>
                          <Link
                            to={group.path}
                            className="font-display text-sm font-bold text-navy hover:text-primary inline-flex items-center gap-1"
                          >
                            {group.label}
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                          <p className="text-xs text-muted mt-0.5">{group.summary}</p>
                        </div>
                      </div>
                      <ul
                        className={`grid gap-1 ${
                          group.items.length > 8 ? 'grid-cols-2' : 'grid-cols-1'
                        }`}
                      >
                        {group.items.map((item) => (
                          <li key={item.path}>
                            <Link
                              to={item.path}
                              className={`block rounded-md px-2.5 py-1.5 text-sm transition-colors ${
                                pathname === item.path
                                  ? 'bg-surface font-semibold text-primary'
                                  : 'text-ink hover:bg-surface hover:text-primary'
                              }`}
                            >
                              <div className="font-medium leading-snug">{item.label}</div>
                              {item.description && (
                                <div className="text-xs text-muted line-clamp-1 mt-0.5">
                                  {item.description}
                                </div>
                              )}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {DIRECT_NAV_LINKS.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`shrink-0 rounded-md px-1.5 xl:px-2.5 py-2 text-xs xl:text-[13px] font-medium transition-colors whitespace-nowrap ${
                isPathActive(link.path)
                  ? 'text-primary bg-surface font-semibold'
                  : 'text-ink hover:text-primary hover:bg-surface/60'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact-us/"
            className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap rounded-md bg-primary px-3 xl:px-3.5 py-2 text-xs xl:text-[13px] font-semibold text-white transition-colors hover:bg-blue-700"
          >
            Contact Us
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 text-ink hover:bg-surface lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-slate-200 bg-white lg:hidden max-h-[calc(100vh-6rem)] overflow-y-auto"
        >
          <nav aria-label="Mobile Navigation" className="mx-auto max-w-7xl px-4 py-4 space-y-2">
            {HEADER_GROUPS.map((group) => {
              const expanded = mobileGroup === group.label;
              return (
                <div key={group.label} className="border-b border-slate-100 pb-2">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setMobileGroup(expanded ? null : group.label)}
                    className="flex w-full items-center justify-between py-2 text-left text-sm font-semibold text-navy"
                  >
                    <span>{group.label}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-muted transition-transform ${
                        expanded ? 'rotate-180 text-primary' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {expanded && (
                    <ul className="mt-1 space-y-1 pl-3 border-l-2 border-slate-200">
                      {group.items.map((item) => (
                        <li key={item.path}>
                          <Link
                            to={item.path}
                            className={`block py-1.5 text-sm ${
                              pathname === item.path
                                ? 'font-semibold text-primary'
                                : 'text-muted hover:text-primary'
                            }`}
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}

            <div className="space-y-1 pt-1">
              {DIRECT_NAV_LINKS.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`block rounded-md py-2 text-sm font-semibold ${
                    isPathActive(link.path) ? 'text-primary' : 'text-navy hover:text-primary'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-200 flex flex-col gap-2">
              <Link
                to="/contact-us/"
                className="inline-flex w-full items-center justify-center rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-white"
              >
                Contact Us
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
