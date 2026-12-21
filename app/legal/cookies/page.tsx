import {cache} from 'react';
import {notFound} from 'next/navigation';
import {CmsLegalPage} from '@/components/CmsLegalPage';
import {usesCmsLegalPages,loadLegalRoute} from '@/lib/cms/legal-page-runtime';
import {legalPageMetadata} from '@/lib/cms/legal-page';
import type {Metadata} from 'next';
const loadCmsPage=cache(()=>loadLegalRoute('/legal/cookies'));
export async function generateMetadata():Promise<Metadata>{if(!usesCmsLegalPages())return legacyMetadata;const content=await loadCmsPage();return content?legalPageMetadata(content.page,content.seoDefaults):{robots:{index:false,follow:false}};}
const legacyMetadata: Metadata = {
  title: "Cookie Policy",
  description: "Learn how Safari Crafters uses essential storage and optional analytics, and how to change your cookie preferences.",
  alternates: { canonical: "/legal/cookies" }
};
export default async function CookiesPage() {
  if(usesCmsLegalPages()){const content=await loadCmsPage();if(!content)notFound();return <CmsLegalPage page={content.page}/>;}
  return (
    <section className="section" style={{ paddingTop: 150 }}>
      <div className="container" style={{ maxWidth: 820 }}>
        <h1 className="h1">Browser storage & analytics</h1>
        <p className="intro">The planner remembers travel preferences in this browser tab for up to 24 hours. Name, email, phone and free-text notes are not included in that saved draft.</p>
        <p>We also keep a random submission reference in the tab to avoid duplicate enquiries when you retry. Closing the tab clears this session storage.</p>
        <p>Optional Google Analytics 4 measurement loads only after you accept analytics. It measures page views, successful enquiries by form type and clicks on WhatsApp, telephone and email links. Our tracking code excludes enquiry details, URL query strings and fragments from these events. We do not enable Google advertising signals, and measurement respects your browser’s Do Not Track setting. Google may process standard browser and device information when the tag runs. Your analytics choice is stored in this browser for up to 180 days; reopen Cookie preferences at any time to change it. See <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">Google’s Privacy Policy</a>.</p>
        <p>We also record selected enquiry steps with a temporary session identifier after analytics consent. These events exclude form contents, URL query strings and IP addresses.</p>
      </div>
    </section>
  );
}
