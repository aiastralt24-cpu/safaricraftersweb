import Link from "next/link";
import {ArrowUpRight, Camera} from "lucide-react";
import {ahmedabadSession as seminar} from "./photography-workshop/sessions";
import styles from "./seminar-banner.module.css";
import {cache} from 'react';
import {CmsHomepage} from '@/components/CmsHomepage';
import {readPublishedHomepage} from '@/lib/cms/published-homepage';
import {homepageMetadata} from '@/lib/cms/homepage-projection';
import { homepage } from "@/lib/data";
import type { Metadata } from "next";
import { ConceptExperience } from "./concept/ConceptExperience";
import "./concept/concept.css";
import "./concept/concept-harmony.css";

const loadHomepage=cache(()=>readPublishedHomepage());
export default async function HomePage() {
  const published=await loadHomepage();
  const home = published ? <CmsHomepage content={published.content} header={published.header}/> : <ConceptExperience />;
  if (Date.now() >= Date.parse("2027-01-16T00:00:00+05:30")) return home;

  return <>
    <aside className={styles.banner} aria-label="Upcoming photography seminar">
      <Camera className={styles.camera} size={20} strokeWidth={1.6} aria-hidden="true"/>
      <div className={styles.copy}>
        <span className={styles.title}>Photography Seminar<span className={styles.mentor}> with {seminar.instructor}</span></span>
        <span className={styles.details}>{seminar.city} · {seminar.dates}</span>
      </div>
      <Link className={styles.book} href="/photography-workshop">Book Now <ArrowUpRight size={15} aria-hidden="true"/></Link>
    </aside>
    {home}
  </>;
}
export async function generateMetadata():Promise<Metadata>{
  const published=await loadHomepage();
  return published?homepageMetadata(published.content.page,published.seoDefaults):legacyMetadata;
}

export const dynamic = "force-dynamic";

const legacyMetadata: Metadata = homepage ? {
  title: homepage.seo?.title || homepage.title,
  description: homepage.seo?.description || homepage.copy,
  alternates: {canonical: "/"},
  openGraph: {title: homepage.seo?.title || homepage.title, description: homepage.seo?.description || homepage.copy,
    images: (homepage.seo?.socialImage || homepage.heroMedia?.posterImage) ? [{url: (homepage.seo?.socialImage || homepage.heroMedia?.posterImage)!.src, alt: (homepage.seo?.socialImage || homepage.heroMedia?.posterImage)!.alt}] : undefined}
} : {};
