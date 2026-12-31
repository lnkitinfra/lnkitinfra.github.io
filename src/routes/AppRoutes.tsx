import { Navigate, Route, Routes } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';
import { HomePage } from '../pages/Home/HomePage';
import { AboutPage } from '../pages/About/AboutPage';
import { SolutionsOverviewPage } from '../pages/Solutions/SolutionsOverviewPage';
import { SolutionDetailPage } from '../pages/Solutions/SolutionDetailPage';
import { DigitalMarketingOverviewPage } from '../pages/DigitalMarketing/DigitalMarketingOverviewPage';
import { DigitalMarketingDetailPage } from '../pages/DigitalMarketing/DigitalMarketingDetailPage';
import { BusinessSolutionsPage } from '../pages/BusinessSolutions/BusinessSolutionsPage';
import { ProductsOverviewPage } from '../pages/Products/ProductsOverviewPage';
import { ProductCategoryPage } from '../pages/Products/ProductCategoryPage';
import { ITSupportOverviewPage } from '../pages/ITSupport/ITSupportOverviewPage';
import { ITSupportDetailPage } from '../pages/ITSupport/ITSupportDetailPage';
import { WebsiteDevelopmentPage } from '../pages/WebsiteDevelopment/WebsiteDevelopmentPage';
import { ContactPage } from '../pages/Contact/ContactPage';
import { CustomersPage } from '../pages/Customers/CustomersPage';
import { PrivacyPolicyPage } from '../pages/Privacy/PrivacyPolicyPage';
import { NotFoundPage } from '../pages/NotFound/NotFoundPage';

const LEGACY_REDIRECTS: Array<[string, string]> = [
  ['/about', '/about-us/'],
  ['/about/', '/about-us/'],
  ['/contact', '/contact-us/'],
  ['/contact/', '/contact-us/'],
  ['/home', '/'],
  ['/home/', '/'],
  ['/website-redesign', '/website-development/'],
  ['/website-redesign/', '/website-development/'],
  ['/business-website-design', '/website-development/'],
  ['/business-website-design/', '/website-development/'],
  ['/custom-website-development', '/solutions/web-application-customization/'],
  ['/custom-website-development/', '/solutions/web-application-customization/'],
  ['/landing-page-development', '/digital-marketing/website-design/'],
  ['/landing-page-development/', '/digital-marketing/website-design/'],
  ['/hardware', '/products/it-infrastructure/'],
  ['/hardware/', '/products/it-infrastructure/'],
  ['/services', '/solutions/'],
  ['/services/', '/solutions/'],
  ['/services/cabling', '/solutions/structured-lan-cabling/'],
  ['/services/cabling/', '/solutions/structured-lan-cabling/'],
  ['/services/wifi', '/solutions/networking-solutions/'],
  ['/services/wifi/', '/solutions/networking-solutions/'],
  ['/services/firewall', '/solutions/it-security/'],
  ['/services/firewall/', '/solutions/it-security/'],
  ['/services/datacenter', '/solutions/server-management/'],
  ['/services/datacenter/', '/solutions/server-management/'],
  ['/services/cctv', '/solutions/cctv-surveillance/'],
  ['/services/cctv/', '/solutions/cctv-surveillance/'],
  ['/services/biometrics', '/solutions/biometric-attendance/'],
  ['/services/biometrics/', '/solutions/biometric-attendance/'],
  ['/services/*', '/solutions/'],
  ['/our-clients', '/customers/'],
  ['/our-clients/', '/customers/'],
  ['/case-studies', '/customers/'],
  ['/case-studies/', '/customers/'],
  ['/amc', '/it-support/it-amc-services/'],
  ['/amc/', '/it-support/it-amc-services/'],
  ['/portfolio/sks-engineering-solutions', '/customers/'],
  ['/portfolio/sks-engineering-solutions/', '/customers/'],
  ['/portfolio/laptop-fixers', '/customers/'],
  ['/portfolio/laptop-fixers/', '/customers/'],
  ['/portfolio/shinde-electricals', '/customers/'],
  ['/portfolio/shinde-electricals/', '/customers/'],
  ['/portfolio/shinde-groups', '/customers/'],
  ['/portfolio/shinde-groups/', '/customers/'],
  ['/portfolio/*', '/solutions/'],
  ['/blog/*', '/digital-marketing/content-marketing/'],
];

export function AppRoutes() {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about-us" element={<AboutPage />} />
        <Route path="/about-us/" element={<AboutPage />} />

        <Route path="/solutions" element={<SolutionsOverviewPage />} />
        <Route path="/solutions/" element={<SolutionsOverviewPage />} />
        <Route path="/solutions/:slug" element={<SolutionDetailPage />} />
        <Route path="/solutions/:slug/" element={<SolutionDetailPage />} />

        <Route path="/digital-marketing" element={<DigitalMarketingOverviewPage />} />
        <Route path="/digital-marketing/" element={<DigitalMarketingOverviewPage />} />
        <Route path="/digital-marketing/:slug" element={<DigitalMarketingDetailPage />} />
        <Route path="/digital-marketing/:slug/" element={<DigitalMarketingDetailPage />} />

        <Route path="/business-solutions" element={<BusinessSolutionsPage />} />
        <Route path="/business-solutions/" element={<BusinessSolutionsPage />} />

        <Route path="/products" element={<ProductsOverviewPage />} />
        <Route path="/products/" element={<ProductsOverviewPage />} />
        <Route path="/products/:slug" element={<ProductCategoryPage />} />
        <Route path="/products/:slug/" element={<ProductCategoryPage />} />

        <Route path="/it-support" element={<ITSupportOverviewPage />} />
        <Route path="/it-support/" element={<ITSupportOverviewPage />} />
        <Route path="/it-support/:slug" element={<ITSupportDetailPage />} />
        <Route path="/it-support/:slug/" element={<ITSupportDetailPage />} />

        <Route path="/website-development" element={<WebsiteDevelopmentPage />} />
        <Route path="/website-development/" element={<WebsiteDevelopmentPage />} />

        <Route path="/customers" element={<CustomersPage />} />
        <Route path="/customers/" element={<CustomersPage />} />

        <Route path="/contact-us" element={<ContactPage />} />
        <Route path="/contact-us/" element={<ContactPage />} />

        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/privacy-policy/" element={<PrivacyPolicyPage />} />

        {/* Legacy redirects */}
        {LEGACY_REDIRECTS.map(([from, to]) => (
          <Route key={from} path={from} element={<Navigate to={to} replace />} />
        ))}

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </MainLayout>
  );
}
