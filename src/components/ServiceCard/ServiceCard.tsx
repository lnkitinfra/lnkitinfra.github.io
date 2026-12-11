import { Link } from 'react-router-dom';
import { ArrowRight, LucideIcon } from 'lucide-react';

interface ServiceCardProps {
  title: string;
  description: string;
  to: string;
  icon: LucideIcon;
  tag?: string;
  linkLabel?: string;
}

export function ServiceCard({
  title,
  description,
  to,
  icon: Icon,
  tag,
  linkLabel = 'Explore service',
}: ServiceCardProps) {
  return (
    <article className="group flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-6 transition-colors hover:border-primary">
      <div>
        <div className="flex items-center justify-between gap-3">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-surface text-primary transition-colors group-hover:bg-primary group-hover:text-white">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
          {tag && (
            <span className="text-[11px] font-semibold uppercase tracking-wider text-muted">
              {tag}
            </span>
          )}
        </div>
        <h3 className="mt-4 font-display text-lg font-bold text-navy">
          <Link to={to} className="hover:text-primary transition-colors">
            {title}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
      </div>
      <div className="mt-5 pt-4 border-t border-slate-100">
        <Link
          to={to}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors group-hover:text-navy"
        >
          {linkLabel}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
