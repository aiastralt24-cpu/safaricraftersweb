import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { MediaGallery } from "@/components/MediaGallery";
import type { Destination, Expedition, FAQItem } from "@/lib/data";
import { getDedicatedDestinationCombos, getDestination } from "@/lib/data";
import { departureLabel, upcomingDepartures } from "@/lib/departures";
import "./RanthambhoreDestinationPage.css";

type Props = {
  destination: Destination;
  heroImage: Destination["image"];
  breadcrumbs: { label: string; href?: string }[];
  faqs: FAQItem[];
  expedition?: Expedition;
};

const fieldNotes = [
  { label: "Tiger country", text: "Bengal tigers move through the reserve on their own terms; sightings are never guaranteed." },
  { label: "Water and stone", text: "Lakes, rocky hills and the old fort give each safari zone a distinct character." },
  { label: "Beyond the tiger", text: "Leopards, sloth bears, deer and birdlife reward a slower look at the forest." }
];

export function RanthambhoreDestinationPage({ destination, heroImage, breadcrumbs, faqs, expedition }: Props) {
  const photos = [...new Map([...destination.gallery, destination.image].map((photo) => [photo.src, photo])).values()];
  const combos = getDedicatedDestinationCombos(destination.slug);
  const journeySuggestions = combos.map((combo) => ({ ...combo, destination: getDestination(combo.imageSlug) }));
  const departures = expedition ? upcomingDepartures(expedition) : [];
  const landscapeImage = photos[1] || photos[0];

  return <main className="ranth-page">
    <section className="ranth-hero" aria-labelledby="ranth-title">
      <Image src={heroImage.src} alt={heroImage.alt} fill priority sizes="100vw" style={{ objectPosition: heroImage.focalPoint || "center" }} />
      <div className="ranth-hero-shade" />
      <div className="ranth-hero-content">
        <h1 id="ranth-title">Ranthambhore</h1>
        <Breadcrumbs items={breadcrumbs} variant="hero" />
      </div>
    </section>

    <section id="ranth-essentials" className="ranth-essentials" aria-label="Ranthambhore at a glance">
      <div className="ranth-essentials-inner">
        <Fact label="Location" value="Rajasthan, India" />
        <Fact label="Best time" value={destination.bestMonths} />
        <Fact label="Wildlife" value="Tigers · Leopards · Sloth bears" />
        <Fact label="Recommended stay" value={destination.idealStay || "At least 4 nights"} />
      </div>
    </section>

    <section id="the-landscape" className="ranth-place ranth-wrap" aria-labelledby="ranth-place-title">
      <div className="ranth-place-image">
        {landscapeImage && <Image src={landscapeImage.src} alt={landscapeImage.alt} fill sizes="(max-width: 760px) 100vw, 56vw" />}
        <span>Ranthambhore · Rajasthan</span>
      </div>
      <div className="ranth-place-copy">
        <p className="ranth-kicker">Inside the reserve</p>
        <h2 id="ranth-place-title">Water, forest <span>&amp;</span> stone.</h2>
        <p className="ranth-place-intro">{destination.intro.split(/\n\s*\n/)[0]}</p>
        <ol className="ranth-field-notes">
          {fieldNotes.map((note, index) => <li key={note.label}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <div><h3>{note.label}</h3><p>{note.text}</p></div>
          </li>)}
        </ol>
        <div className="ranth-gateway"><span>Getting there</span><p>{destination.gateway}</p></div>
      </div>
    </section>

    <section className="ranth-gallery" aria-labelledby="ranth-gallery-title">
      <div className="ranth-wrap">
        <header className="ranth-gallery-heading">
          <p className="ranth-kicker">Photo journal</p>
          <h2 id="ranth-gallery-title">Ranthambhore, in <em>frames.</em></h2>
        </header>
        <MediaGallery images={photos} label="Ranthambhore field photographs" variant="story" initialCount={6} maxImages={photos.length} showCredits />
      </div>
    </section>

    {journeySuggestions.length > 0 && <section className="ranth-journeys ranth-wrap" aria-labelledby="ranth-journeys-title">
      <header className="ranth-journey-heading"><p className="ranth-kicker">Continue the journey</p><h2 id="ranth-journeys-title">Go further in India.</h2></header>
      <ul className="ranth-journey-list">{journeySuggestions.map((combo) => <li key={combo.title}>
        <Link href={combo.href}>
          <div className="ranth-journey-image">
            {combo.destination?.image && <Image src={combo.destination.image.src} alt={combo.destination.image.alt} fill sizes="(max-width: 700px) 100vw, 33vw" style={{ objectPosition: combo.destination.image.focalPoint || "center" }} />}
          </div>
          <div className="ranth-journey-copy"><h3>{combo.title}</h3><p>{combo.description}</p></div>
          <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </li>)}</ul>
    </section>}

    {expedition && <section className="ranth-expedition" aria-labelledby="ranth-expedition-title">
      <div className="ranth-wrap">
        <div className="ranth-expedition-card">
          <div className="ranth-expedition-story">
            <p className="ranth-kicker">Photography expedition</p>
            <h2 id="ranth-expedition-title">Ranthambhore, through the lens.</h2>
            <p>Photograph tigers and their forest surroundings in Ranthambhore, Rajasthan.</p>
            <dl className="ranth-expedition-facts">
              <div><dt>Duration</dt><dd>{expedition.duration || "To be confirmed"}</dd></div>
              <div><dt>Group size</dt><dd>{expedition.groupSize}</dd></div>
              <div><dt>Led by</dt><dd>{expedition.mentor}</dd></div>
            </dl>
            <div className="ranth-departures" aria-label="Upcoming expedition departures">
              <p className="ranth-kicker">Upcoming departures</p>
              {departures.length ? <ul>{departures.map((departure) => <li key={`${departure.date}-${departure.endDate || ""}`}>
                <time dateTime={departure.date}>{departureLabel(departure)}</time>
                <span className={`ranth-status ranth-status-${departure.status.toLowerCase().replaceAll(" ", "-")}`}>{departure.status}</span>
              </li>)}</ul> : <p className="ranth-no-dates">New dates are being planned.</p>}
              <Link className="ranth-departure-link" href={`/photo-expeditions/${expedition.slug}#expedition-enquiry`}>Ask about dates <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
          </div>
          {expedition.image && <div className="ranth-expedition-media"><Image src={expedition.image.src} alt={expedition.image.alt} fill sizes="(max-width: 700px) 100vw, 30vw" style={{ objectPosition: expedition.image.focalPoint || "center" }} /></div>}
        </div>
      </div>
    </section>}

    <section className="ranth-planning ranth-wrap" aria-labelledby="ranth-planning-title">
      <div className="ranth-planning-aside"><p className="ranth-kicker">Useful to know</p><h2 id="ranth-planning-title">Before you travel.</h2><p>Park access and safari permits shape each visit. A specialist can confirm current details as your route takes shape.</p><Link href={`/plan?destination=${destination.slug}`}>Talk to a specialist <ArrowUpRight size={16} aria-hidden="true" /></Link></div>
      <div className="ranth-faqs">{faqs.map((faq) => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</div>
    </section>
  </main>;
}

function Fact({ label, value }: { label: string; value: string }) {
  return <div className="ranth-fact"><dt>{label}</dt><dd>{value}</dd></div>;
}
