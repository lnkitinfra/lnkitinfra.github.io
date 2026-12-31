import { Server, Cpu, Sliders, Wrench } from 'lucide-react';
import { SEO } from '../../components/SEO/SEO';
import { Breadcrumbs } from '../../components/Breadcrumbs/Breadcrumbs';
import { ServiceCard } from '../../components/ServiceCard/ServiceCard';
import { CTASection } from '../../components/CTA/CTASection';
import { PRODUCT_CATEGORIES } from '../../data/products';

const breadcrumbs = [
  { name: 'Home', path: '/' },
  { name: 'Products', path: '/products/' },
];

const ICON_MAP = {
  'it-infrastructure': Server,
  'software-solutions': Cpu,
  'software-customization': Sliders,
  support: Wrench,
};

export function ProductsOverviewPage() {
  return (
    <>
      <SEO
        title="IT Products, Software & Support in Pune, Maharashtra & India | LNK IT INFRA"
        description="Business-grade IT infrastructure hardware, software solutions, custom software modules, and installation & maintenance support across Pune, Maharashtra, Gujarat, Karnataka, Telangana, Andhra Pradesh & India."
        path="/products/"
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-navy text-white border-b border-slate-800 py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} dark />
          <p className="text-xs font-bold uppercase tracking-widest text-cyanBrand">
            Hardware, Software &amp; Configuration
          </p>
          <h1 className="mt-2 max-w-3xl font-display text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
            Business Technology Products Matched to Operational Scope
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
            We size, supply, configure, and support business infrastructure equipment, productivity and security software, targeted customizations, and ongoing lifecycle maintenance—always recommending specs aligned to your actual requirements.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-16 bg-surface border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {PRODUCT_CATEGORIES.map((category) => (
              <ServiceCard
                key={category.slug}
                title={category.title}
                description={category.heroSummary}
                to={category.path}
                icon={ICON_MAP[category.slug as keyof typeof ICON_MAP] || Server}
                tag={category.eyebrow}
                linkLabel="View category details"
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-lg border border-slate-200 bg-surface p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-navy">
              Requirement-Based Quotations Instead of Generic Price Lists
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
              Enterprise switches, firewall licensing tiers, server storage layouts, and software subscriptions depend on user counts, throughput requirements, and warranty coverage. Share your requirements with our team to receive a clean, itemized technical specification and quotation tailored to your environment.
            </p>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Hardware & Software Enquiries"
        heading="Need Help Sizing Hardware or Licensing?"
        description="Contact us with your workstation count, office layout, or software requirements for clear product recommendations."
        whatsappContext="Hello LNK IT INFRA, I would like a recommendation and quotation for IT products/software."
      />
    </>
  );
}
