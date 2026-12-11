import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQSchemaItem } from '../../utils/seo';

interface FAQAccordionProps {
  items: FAQSchemaItem[];
  heading?: string;
  eyebrow?: string;
}

export function FAQAccordion({
  items,
  heading = 'Frequently Asked Questions',
  eyebrow = 'Clarifications',
}: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-14 lg:py-16 bg-white border-t border-slate-200">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">{eyebrow}</p>
          <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">{heading}</h2>
        </div>
        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const btnId = `faq-btn-${idx}`;
            return (
              <div key={item.question} className="py-4">
                <h3 className="font-display text-base font-semibold text-navy sm:text-lg">
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-start justify-between gap-4 text-left py-1 text-navy hover:text-primary transition-colors"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`mt-1 h-5 w-5 shrink-0 text-muted transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-primary' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  hidden={!isOpen}
                  className="mt-2.5 pr-8 text-sm leading-relaxed text-muted sm:text-base"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
