import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppRoutes } from './routes/AppRoutes';
import { STATIC_PAGES } from './routes/routeManifest';
import { SeoContext, SeoProps, renderSeoHeadHtml } from './utils/seo';
import { SITE_INFO } from './data/site';

export function getPrerenderRoutes(): string[] {
  return STATIC_PAGES;
}

export function getSiteDomain(): string {
  return SITE_INFO.domain;
}

export function renderRoute(url: string): { appHtml: string; headHtml: string } {
  let capturedSeo: SeoProps = {
    title: 'LNK IT INFRA | IT Infrastructure, Business Automation & Digital Marketing',
    description:
      'LNK IT INFRA provides IT infrastructure, network security, business automation, software solutions, website development, IT support, and digital marketing.',
    path: url,
  };

  const appHtml = renderToString(
    <StrictMode>
      <SeoContext.Provider
        value={{
          setSeo: (props) => {
            capturedSeo = props;
          },
        }}
      >
        <StaticRouter location={url}>
          <AppRoutes />
        </StaticRouter>
      </SeoContext.Provider>
    </StrictMode>,
  );

  return {
    appHtml,
    headHtml: renderSeoHeadHtml(capturedSeo),
  };
}
