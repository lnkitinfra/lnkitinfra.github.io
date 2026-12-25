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
        <Route path="/about" element={<Navigate to="/about-us/" replace />} />
        <Route path="/about/" element={<Navigate to="/about-us/" replace />} />
        <Route path="/contact" element={<Navigate to="/contact-us/" replace />} />
        <Route path="/contact/" element={<Navigate to="/contact-us/" replace />} />
        <Route path="/website-redesign" element={<Navigate to="/website-development/" replace />} />
        <Route path="/website-redesign/" element={<Navigate to="/website-development/" replace />} />
        <Route path="/business-website-design" element={<Navigate to="/website-development/" replace />} />
        <Route path="/business-website-design/" element={<Navigate to="/website-development/" replace />} />
        <Route path="/custom-website-development" element={<Navigate to="/solutions/web-application-customization/" replace />} />
        <Route path="/custom-website-development/" element={<Navigate to="/solutions/web-application-customization/" replace />} />
        <Route path="/landing-page-development" element={<Navigate to="/digital-marketing/website-design/" replace />} />
        <Route path="/landing-page-development/" element={<Navigate to="/digital-marketing/website-design/" replace />} />
        <Route path="/portfolio/*" element={<Navigate to="/solutions/" replace />} />
        <Route path="/blog/*" element={<Navigate to="/digital-marketing/content-marketing/" replace />} />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </MainLayout>
  );
}
