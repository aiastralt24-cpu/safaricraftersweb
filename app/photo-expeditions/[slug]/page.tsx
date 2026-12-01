import { photoTourFaqs, uniqueTourCopy } from '@/lib/tour-content';
import {cache} from 'react';
import {CmsExpedition} from '@/components/CmsExpedition';
import {PublicEnquiryForm} from '@/components/PublicEnquiryForm';
import {readPublishedExpedition,publicExpeditionConfig} from '@/lib/cms/public-expedition-runtime';
import {usesCmsExpedition,publishedExpeditionMetadata} from '@/lib/cms/expedition-route';
import {readSeoDefaults} from '@/lib/cms/seo-settings';
import informationStyles from "@/components/TourInformation.module.css";
import { tourPriceLabel } from "@/lib/tour-pricing";
import { upcomingDepartures, departureLabel } from "@/lib/departures";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { EditorialProse } from "@/components/EditorialProse";
import { PageHero } from "@/components/PageHero";
import { MediaGallery } from "@/components/MediaGallery";
import { Itinerary } from "@/components/Itinerary";
import { ExpeditionEnquiry } from "@/components/ExpeditionEnquiry";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, expeditionSchema, faqSchema } from "@/lib/structured-data";
import { expeditions, getDestination, getExpedition } from "@/lib/data";
import "../../detail.css";

const loadCmsExpedition=cache((slug:string)=>readPublishedExpedition(slug,publicExpeditionConfig()));

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  if(usesCmsExpedition())return [];
  return expeditions.map((expedition) => ({ slug: expedition.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if(usesCmsExpedition()){const expedition=await loadCmsExpedition(slug);if(!expedition)notFound();return publishedExpeditionMetadata(expedition,await readSeoDefaults(),process.env.CMS_PUBLIC_SITE_ORIGIN??'https://safaricrafters.com');}
  const expedition = getExpedition(slug);
  if (!expedition) return {};
  return {
    title: expedition.seo?.title || expedition.title,
    description: expedition.seo?.description || expedition.description,
    alternates: {canonical: `/photo-expeditions/${expedition.slug}`},
    openGraph: {title: expedition.seo?.title || expedition.title, description: expedition.seo?.description || expedition.description, images: [{url: (expedition.seo?.socialImage || expedition.image).src, alt: (expedition.seo?.socialImage || expedition.image).alt}]}
  };
}

export default async function ExpeditionDetailPage({ params }: Props) {
  const { slug } = await params;
  if(usesCmsExpedition()){
    const expedition=await loadCmsExpedition(slug);if(!expedition)notFound();
    return <CmsExpedition expedition={expedition} enquiry={<PublicEnquiryForm formId={expedition.form.recordId} expedition={{recordId:expedition.recordId,revisionId:expedition.revisionId,slug:expedition.content.slug,formRevisionId:expedition.form.publishedRevisionId,departures:expedition.upcoming}}/>}/>;
  }
  const expedition = getExpedition(slug);
  if (!expedition) notFound();
  const heroSummaries: Record<string, {title:string; copy:string}> = {
    "kaziranga-wildlife-photography-expedition": {title:"Kaziranga", copy:"Six wildlife safaris, grassland encounters and a Gibbon Sanctuary visit, with photography mentoring from Team Safari Crafters."},
    "kamchatka-wildlife-photography-expedition": {title:"Kamchatka", copy:"Brown bears, salmon waters and photography on the shores of Lake Kuril."},
    "kanha-wildlife-photography-expedition": {title:"Kanha", copy:"Five days of wildlife photography, winter light and expert mentoring in Kanha’s forests and meadows."},
    "laikipia-black-leopard-expedition": {title:"Laikipia", copy:"Black leopard tracking and patient photography in Kenya’s private conservancies."},
    "svalbard-expedition": {title:"Svalbard", copy:"An intimate Arctic voyage shaped by sea ice, wildlife and extraordinary light."},
    "the-pantanal-wetlands": {title:"The Pantanal", copy:"Jaguar encounters, river safaris and remarkable birdlife in Brazil’s vast wetlands."}
  };
  const heroSummary = heroSummaries[slug] || {title:expedition.title.replace(/ Photography Expedition$/, ""), copy:expedition.description};
  const heroImage = (slug === "kaziranga-wildlife-photography-expedition" || slug === "kamchatka-wildlife-photography-expedition") ? expedition.image : expedition.gallery.find((image, index) => index > 0 && image.src !== expedition.image.src)
    || expedition.gallery.find((image) => image.src !== expedition.image.src)
    || expedition.image;
  const tourDestinations: Record<string, string> = {
    "snow-leopard-photography-expedition": "spiti-valley",
    "corbett-wildlife-photography-expedition": "corbett",
    "tadoba-wildlife-photography-expedition": "tadoba",
    "kamchatka-wildlife-photography-expedition": "kamchatka",
    "kanha-wildlife-photography-expedition": "kanha",
    "laikipia-black-leopard-expedition": "laikipia",
    "svalbard-expedition": "svalbard",
    "the-pantanal-wetlands": "pantanal",
    "bharatpur-photography-expedition": "bharatpur-keoladeo",
    "panna-photography-expedition": "panna",
    "ranthambhore-photography-expedition": "ranthambhore",
    "kaziranga-wildlife-photography-expedition": "kaziranga"
  };
  const destinationSlug = tourDestinations[expedition.slug];
  const linkedDestination = destinationSlug ? getDestination(destinationSlug) : undefined;
  const destinationTeaserImage = linkedDestination?.gallery.find(image => /gorge|landscape/i.test(image.alt)) || linkedDestination?.gallery.find(image => /river|cliff|forest/i.test(image.alt)) || linkedDestination?.image;
  const destinationGallery = destinationSlug === "kaziranga"
    ? (getDestination("kaziranga")?.gallery ?? []).filter((_, index) => [2, 3, 4, 6, 9].includes(index))
    : [];
  const seenImages = new Set<string>();
  const visualGallery = [expedition.image, ...expedition.gallery, ...destinationGallery]
    .filter((image) => image.src !== heroImage.src)
    .filter((image) => !destinationSlug || (image.src.startsWith(`/assets/destinations/${destinationSlug}/`) || image.src.startsWith(`/assets/expeditions/${destinationSlug}/`)))
    .filter((image) => {
      if (seenImages.has(image.src)) return false;
      seenImages.add(image.src);
      return true;
    });
  const departures = upcomingDepartures(expedition);
  const bookableDepartures = departures.filter(item => item.status !== "Full");
  const departure = expedition.enquiryDeparture || (bookableDepartures.length ? departureLabel(bookableDepartures[0]) : undefined);
  const primaryDepartures = departures.slice(0, 3);
  const additionalDepartures = departures.slice(3);
  const faqs = photoTourFaqs(expedition);
  const intro = uniqueTourCopy(expedition.intro.split(/\n\s*\n/), [expedition.heroCopy || expedition.description]).join('\n\n');
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Photography Tours", path: "/photo-expeditions" },
    { name: expedition.title, path: `/photo-expeditions/${expedition.slug}` }
  ];

  return (
    <>
      <JsonLd data={expeditionSchema(expedition)} />
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />
      <div className="expedition-hero"><PageHero
        variant="destination"
        titleSize="compact"
        showCredit={false}
        accent={expedition.heroTitle || heroSummary?.title || expedition.title}
        title={expedition.heroTitle || heroSummary?.title || expedition.title}
        image={heroImage}
        breadcrumbs={breadcrumbs.map((item, index) => ({ label: index === breadcrumbs.length - 1 ? heroSummary?.title || item.name : item.name, ...(index < breadcrumbs.length - 1 ? { href: item.path } : {}) }))}
      /></div>
      <article className="section detail expedition-detail">
        <div className="container expedition-opening-layout">
          <section className="expedition-story" aria-labelledby="expedition-inside-title">
            <h2 className="expedition-section-title" id="expedition-inside-title">Inside the expedition</h2>
            <EditorialProse
              text={intro}
              className="intro editorial-prose"
              collapsible
              desktopLines={5}
              mobileLines={4}
            />
            {linkedDestination && destinationTeaserImage ? <section className="expedition-destination-teaser" aria-label={`${linkedDestination.title} destination guide`}>
              <Link href={`/destinations/${linkedDestination.slug}`} className="expedition-destination-card">
                <span className="expedition-destination-image">
                  <Image src={destinationTeaserImage.src} alt={destinationTeaserImage.alt} fill sizes="(max-width: 760px) 100vw, 30vw" style={{ objectPosition: destinationTeaserImage.focalPoint }} />
                </span>
                <span className="expedition-destination-teaser-copy">
                  <span className="eyebrow">Destination guide · {linkedDestination.region}</span>
                  <span className="expedition-destination-title">{linkedDestination.title}, beyond the safari.</span>
                  <span className="expedition-destination-description">{linkedDestination.description.split(/(?<=[.!?])\s+/).slice(0, 2).join(" ")}</span>
                  <span className="expedition-destination-teaser-link">Explore {linkedDestination.title} <span aria-hidden="true">↗</span></span>
                </span>
              </Link>
            </section> : null}
          </section>
          <div className="expedition-booking-stack">
            <aside className="expedition-departure-panel" aria-labelledby="expedition-departures-title">
              <p className="eyebrow">Plan your dates</p>
              <h2 id="expedition-departures-title">Upcoming departures</h2>
              {primaryDepartures.length ? <ul className="expedition-departure-list">{primaryDepartures.map(item => {
                const status = item.status === "Full" ? "Sold out" : item.availability && item.status === "Available" ? item.availability : item.status;
                return <li key={item.date}>
                  <div className="expedition-departure-date"><time dateTime={item.date}>{departureLabel(item)}</time><span className={`departure-status departure-status-${item.status.toLowerCase().replace(/ /g,"-")}`}>{status}</span></div>
                  <p>{tourPriceLabel(expedition.price)}</p>
                  {item.status === "Full" && expedition.enquiryDeparture ? <small>Booking enquiry: {expedition.enquiryDeparture}</small> : null}
                </li>;
              })}</ul> : <p className="expedition-no-departures">New dates are being planned. Enquire to register your interest.</p>}
              {additionalDepartures.length ? <details className="expedition-more-departures">
                <summary>View {additionalDepartures.length} more {additionalDepartures.length === 1 ? "date" : "dates"}</summary>
                <ul className="expedition-departure-list">{additionalDepartures.map(item => {
                  const status = item.status === "Full" ? "Sold out" : item.availability && item.status === "Available" ? item.availability : item.status;
                  return <li key={item.date}>
                    <div className="expedition-departure-date"><time dateTime={item.date}>{departureLabel(item)}</time><span className={`departure-status departure-status-${item.status.toLowerCase().replace(/ /g,"-")}`}>{status}</span></div>
                    <p>{tourPriceLabel(expedition.price)}</p>
                  </li>;
                })}</ul>
              </details> : null}
              <Link className="expedition-departure-cta" href="#expedition-enquiry">Enquire about dates <span aria-hidden="true">↗</span></Link>
            </aside>
            <section className="expedition-booking-details" aria-labelledby="tour-booking-title">
              <p className="eyebrow">Before you book</p>
              <h2 id="tour-booking-title">A few useful details.</h2>
              <p>{expedition.publicationStatus === "preview" ? "The final programme, accommodation, group size and price are still being confirmed. Ask the team for confirmed details before booking travel." : "Request the confirmed itinerary, accommodation and inclusions for your chosen departure before booking travel."}</p>
              <Link href="#expedition-enquiry">Request booking details <span aria-hidden="true">↗</span></Link>
              <div className="expedition-prebook-details">
                {expedition.equipment ? <details><summary>Camera equipment</summary><p>{expedition.equipment}</p></details> : null}
                {expedition.days.length ? <details><summary>Day-by-day itinerary</summary><Itinerary days={expedition.days} title="Expedition rhythm" /></details> : null}
                {expedition.inclusions?.length ? <details><summary>What is included</summary><ul>{expedition.inclusions.map(item => <li key={item}>{item}</li>)}</ul></details> : null}
                {expedition.exclusions?.length ? <details><summary>What is not included</summary><ul>{expedition.exclusions.map(item => <li key={item}>{item}</li>)}</ul></details> : null}
                <details><summary>What does the price cover?</summary><p>Ask the team to confirm inclusions, exclusions, currency, taxes and any additional costs in writing for your chosen departure.</p></details>
                <details><summary>Payment and cancellation</summary>{expedition.paymentTerms?.split(/\n\s*\n/).map((text, index) => <p key={`payment-${index}`}>{text}</p>)}{expedition.cancellationPolicy?.split(/\n\s*\n/).map((text, index) => <p key={`cancellation-${index}`}>{text}</p>)}{!expedition.paymentTerms && !expedition.cancellationPolicy ? <p>Request the deposit amount, balance due date, cancellation charges and any non-refundable costs for your selected departure before making a payment. These details are not published for this tour.</p> : null}</details>
              </div>
            </section>
          </div>
        </div>
        {visualGallery.length ? (
          <section className="container detail-section detail-gallery expedition-field-notes" aria-labelledby="expedition-field-notes-title">
            <header>
              <div>
                <p className="eyebrow">Field notes in photographs</p>
                <h2 className="h2" id="expedition-field-notes-title">From the field.</h2>
              </div>
              <p>Wildlife encounters sit within a larger story of weather, terrain, patience and place.</p>
            </header>
            <MediaGallery images={visualGallery} maxImages={30} initialCount={6} showCredits={false} label={`${expedition.title} complete photographic journal`} />
          </section>
        ) : null}
        <section data-tour-faq className="container expedition-prebook" aria-labelledby="tour-faq-heading">
          <div className={informationStyles.intro}>
            <p className="eyebrow">Photography tour questions</p>
            <h2 id="tour-faq-heading">Before you <em className="editorial-accent">set out.</em></h2>
          </div>
          <div className={informationStyles.questions}>
            <p className="eyebrow">Photography tour questions</p>
            {faqs.map(faq => <details key={faq.question} name="photography-faq"><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}
          </div>
        </section>
        <ExpeditionEnquiry
          title={expedition.title}
          slug={expedition.slug}
          departure={departure}
          departureOptions={expedition.enquiryDeparture ? [expedition.enquiryDeparture] : bookableDepartures.map(item=>departureLabel(item))}
          mentor={expedition.mentor}
          region={expedition.category}
        />
      </article>
    </>
  );
}

// Time-based departure filtering must not be frozen at build time.
export const dynamic = "force-dynamic";
