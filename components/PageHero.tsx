import Image from "next/image";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/Breadcrumbs";
import { ImageAsset } from "@/lib/data";
import "./PageHero.css";

type PageHeroProps = {
  title: string;
  titleSize?: "default" | "compact";
  accent?: string;
  copy?: string;
  image: ImageAsset;
  meta?: string;
  focalPoint?: string;
  showImage?: boolean;
  showCredit?: boolean;
  variant?: "default" | "destination";
  breadcrumbs?: BreadcrumbItem[];
};

export function PageHero({ title, titleSize = "default", accent, image, focalPoint, showImage = true, variant = "default", breadcrumbs }: PageHeroProps) {
  const accents: Record<string, string> = {
    "Field craft, framed.": "framed.",
    "Journeys, designed.": "designed.",
    "The wild, considered.": "considered.",
    "The Journal": "Journal",
    "A subcontinent, read slowly.": "slowly.",
    "Africa, without the shorthand.": "Africa",
    "A wilder western hemisphere.": "wilder",
    "At the edge of the map.": "edge",
    "India, privately composed.": "India",
    "Kenya": "Kenya",
    "What stayed with them.": "stayed",
    "Founded in the field.": "field.",
    "Begin the conversation.": "conversation.",
    "Named specialists, not anonymous enquiry desks.": "specialists",
  };
  const emphasis = accent || accents[title];
  const accentStart = emphasis ? title.indexOf(emphasis) : -1;
  const titleLength = title.replace(/\s+/g, " ").trim().length;
  const titleScale = titleLength >= 36 ? " page-hero-title-long" : titleLength >= 25 ? " page-hero-title-medium" : "";
  return (
    <section className={`page-hero${titleSize === "compact" ? " page-hero-title-compact" : ""}${showImage ? "" : " page-hero-textual"}${variant === "destination" ? ` page-hero-destination${titleScale}` : ""}`}>
      {showImage ? <Image
        src={image.src}
        alt={image.alt}
        fill
        priority
        loading="eager"
        sizes="100vw"
        style={{ objectPosition: focalPoint || image.focalPoint || "center" }}
      /> : null}
      <div className="page-hero-scrim" />
      <div className="container page-hero-content reveal">
        {variant !== "destination" && breadcrumbs?.length ? <Breadcrumbs items={breadcrumbs} variant="hero" /> : null}
        <h1 className="h1">{emphasis && accentStart >= 0 ? <>{title.slice(0, accentStart)}<em className="editorial-accent editorial-accent-light">{emphasis}</em>{title.slice(accentStart + emphasis.length)}</> : title}</h1>
        {variant === "destination" && breadcrumbs?.length ? <Breadcrumbs items={breadcrumbs} variant="hero" /> : null}
      </div>
    </section>
  );
}
