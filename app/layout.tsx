import {headers} from 'next/headers';
import {QuickActions} from '@/components/QuickActions';
import {cmsPathHeader,localizedRequest} from '@/lib/cms/localized-request';
import {loadLocalizedVisitor} from '@/lib/cms/localized-visitor';
import {LocalizedDocumentNavigation} from '@/components/LocalizedDocumentNavigation';
import {Header} from '@/components/Header';
import {CmsFooter} from '@/components/CmsFooter';
import {CmsMessages} from '@/components/CmsMessages';
import {CookiePreferences} from '@/components/CookiePreferences';
import {cache} from 'react';
import {readBrandSettings} from '@/lib/cms/brand-settings';
import {brandMetadata,publishedOrganizationSchema} from '@/lib/cms/brand-metadata';
import {readSeoDefaults} from '@/lib/cms/seo-settings';
import {rootSeoMetadata} from '@/lib/cms/root-seo-metadata';
import { SiteCookiePreferences } from '@/components/SiteCookiePreferences';
import { FunnelTracking } from "@/components/FunnelTracking";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./editorial-surfaces.css";
import { StoreCartProvider } from "@/components/StoreCart";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteMessages } from "@/components/SiteMessages";
import { JsonLd } from "@/components/JsonLd";
import { organizationSchema } from "@/lib/structured-data";
import { BrandPageTransition } from "@/components/BrandPageTransition";

const localizedContext=cache(async()=>process.env.CMS_LOCALIZED_PAGES_ENABLED==='true'?localizedRequest((await headers()).get(cmsPathHeader)??''):null);
const loadBrandSettings=cache(()=>readBrandSettings());
const legacyMetadata: Metadata = {
  title: {
    default: "Luxury Wildlife Safaris in India & Africa | Safari Crafters",
    template: "%s | Safari Crafters"
  },
  description:
    "Private luxury wildlife safaris and photography expeditions in India, Africa and beyond. Tiger, leopard and snow leopard journeys designed around you.",
  metadataBase: new URL("https://www.safaricrafters.com"),
  openGraph: {
    title: "Luxury Wildlife Safaris in India & Africa | Safari Crafters",
    description:
      "Private luxury wildlife safaris and photography expeditions in India, Africa and beyond. Tiger, leopard and snow leopard journeys designed around you.",
    url: "https://www.safaricrafters.com",
    siteName: "Safari Crafters",
    type: "website",
    images: [{ url: "/assets/safari-crafters/ranthambhore-tiger-family-restored-v2.png", width: 1261, height: 1261, alt: "Tiger family walking through Ranthambhore" }]
  },
  twitter: { card: "summary_large_image", title: "Safari Crafters", description: "Private, photography-led safari journeys." },
  alternates: { canonical: "/" }
};

export async function generateMetadata():Promise<Metadata>{
  const localized=await localizedContext();
  if(localized)return {metadataBase:new URL('https://www.safaricrafters.com')};
  const [defaults,branding]=await Promise.all([readSeoDefaults(),loadBrandSettings()]);
  const metadata=defaults?rootSeoMetadata(legacyMetadata,defaults):legacyMetadata;
  return branding?brandMetadata(metadata,branding.brand):metadata;
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#142015"
};

export default async function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localized=await localizedContext();
  if(localized){
    const content=await loadLocalizedVisitor(localized.path,localized.locale);
    const shell=content?.shell;
    return <html lang={localized.locale} data-scroll-behavior="smooth"><body><LocalizedDocumentNavigation/>{shell?<>
      <a className="skip-link" href="#main">{shell.interfaceText.skipLink}</a><FunnelTracking/><GoogleAnalytics/>
      <Header cmsHeader={shell.header} showCart={false}/>
      <main id="main"><CmsMessages settings={shell.settings}>{children}</CmsMessages></main>
      <CmsFooter settings={shell.settings} interfaceText={shell.interfaceText}/>
      <CookiePreferences settings={shell.settings.cookies} saveError={shell.interfaceText.cookieSaveError}/>
    </>:children}</body></html>;
  }
  const branding=await loadBrandSettings();
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <LocalizedDocumentNavigation/>
        <JsonLd data={branding?publishedOrganizationSchema(branding,"https://www.safaricrafters.com"):organizationSchema()} />
        <a className="skip-link" href="#main">
          Skip to main content
        </a>
        <FunnelTracking />
        <GoogleAnalytics />
        <StoreCartProvider>
        <BrandPageTransition />
        <SiteHeader />
        <main id="main"><SiteMessages>{children}</SiteMessages></main>
        <SiteFooter />
        <SiteCookiePreferences />
        <QuickActions />
        </StoreCartProvider>
      </body>
    </html>
  );
}
