"use client";

import { homepage } from "@/lib/data";

import { PreferredPartners } from "@/components/PreferredPartners";
import { MiceSection } from "@/components/MiceSection";

import Link from "next/link";
import "./journey-collection.css";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, Menu, MoveRight, Pause, Play, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BrandMark } from "@/components/BrandMark";
import { CountUp } from "@/components/CountUp";
import type { ImageAsset } from "@/lib/data";
import { upcomingDepartures, departureLabel } from "@/lib/departures";
import { destinations, expeditions, journeys, specialists, testimonials } from "@/lib/data";

const heroJourney = journeys[0];
const featuredDestination = destinations.find((item) => item.slug === "jawai") ?? destinations[0];
const photoExpedition = expeditions[0];
const showHomepagePrivateAviation = false;
const showHomepageCorporateJourneys = false;
const showHomepageWildestPlaces = false;
const showHomepageConservation = false;
const showHomepagePhotographicWorlds = false;
const showHomepageSpeciesIndex = false;
const showHomepageSpeciesEditorial = false;

const homepageJourneySlugs = [
  "big-cats-of-india",
  "heart-of-the-wildcentral-indias-six-park-safari",
  "trail-of-the-himalayan-firefox-a-red-panda-rhino-expedition",
  "deserts-lions-dunesan-expedition-into-indias-wild-heart",
  "whiskers-stripes-and-roarssafari-adventures-with-indias-big-cats"
];

const homepageJourneys = homepageJourneySlugs
  .map((slug) => journeys.find((journey) => journey.slug === slug))
  .filter((journey): journey is (typeof journeys)[number] => Boolean(journey))
  .map((journey) => ({
    ...journey,
    image: journey.slug === "big-cats-of-india" ? journey.image : journey.heroImage || journey.image
  }));

const journeyTypeOptions = [
  {
    title: "Private Journeys",
    summary: "Made around you, and the way you like to travel.",
    href: "/journeys",
    image: "/assets/safari-crafters/jawai-leopard-portrait.JPG",
    alt: "Leopard resting on the granite hills of Jawai, Rajasthan"
  },
  {
    title: "Photography Tours",
    summary: "Specialist-led departures, with time in the field.",
    href: "/photo-expeditions",
    image: "/assets/safari-crafters/the-pantanal-wetlands-af117fe5.jpg",
    alt: "Jaguar walking through the Pantanal wetlands, Brazil"
  },
  {
    title: "Bespoke Safaris",
    summary: "Private safaris shaped by expert field knowledge.",
    href: "/guided-bespoke-safaris",
    image: "/assets/safari-crafters/laipikia-001e24e7.jpg",
    alt: "Black leopard in Laikipia, Kenya"
  },
  {
    title: "Corporate & MICE",
    summary: "Incentive travel, retreats and considered hospitality.",
    href: "/mice",
    image: "/assets/destinations/kanha/field-photographs/8a6eba1b2e6a.webp",
    alt: "Safari vehicle driving through sunlit forest in Kanha"
  },
  {
    title: "Private Jet",
    summary: "Seamless connections to far-flung landscapes.",
    href: "/private-aviation",
    image: "/assets/kairamya/private-aviation-hero.jpg",
    alt: "Private aircraft ready for a safari journey"
  }
];

function JourneyCollectionShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isInteracting, setIsInteracting] = useState(false);
  const showcaseRef = useRef<HTMLDivElement>(null);
  const journeyOptions = homepageJourneys.map((journey) => ({
    title: journey.title,
    summary: journey.region,
    href: `/journeys/${journey.slug}`,
    image: journey.image.src,
    alt: journey.image.alt
  }));
  const activeOption = journeyOptions[activeIndex];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setIsAutoPlaying(false);
  }, []);

  useEffect(() => {
    if (!isAutoPlaying || isInteracting || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      const bounds = showcaseRef.current?.getBoundingClientRect();
      if (!bounds || bounds.bottom <= 0 || bounds.top >= window.innerHeight) return;
      setActiveIndex((current) => (current + 1) % journeyOptions.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [activeIndex, isAutoPlaying, isInteracting, journeyOptions.length]);

  const selectOption = (index: number) => setActiveIndex(index);

  return (
    <div
      className="concept-journey-showcase"
      ref={showcaseRef}
      onMouseEnter={() => setIsInteracting(true)}
      onMouseLeave={() => setIsInteracting(false)}
      onFocusCapture={() => setIsInteracting(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsInteracting(false);
      }}
    >
      <div className="concept-journey-showcase-list" role="tablist" aria-label="Featured journeys" aria-orientation="vertical">
        {journeyOptions.map((option, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              aria-controls="journey-feature-panel"
              aria-selected={isActive}
              className={`concept-journey-showcase-tab${isActive ? " is-active" : ""}`}
              id={`journey-feature-tab-${index}`}
              key={option.title}
              onClick={() => selectOption(index)}
              onKeyDown={(event) => {
                const next = event.key === "ArrowDown" || event.key === "ArrowRight"
                  ? (index + 1) % journeyOptions.length
                  : event.key === "ArrowUp" || event.key === "ArrowLeft"
                    ? (index - 1 + journeyOptions.length) % journeyOptions.length
                    : -1;
                if (next < 0) return;
                event.preventDefault();
                selectOption(next);
                document.getElementById(`journey-feature-tab-${next}`)?.focus();
              }}
              role="tab"
              tabIndex={isActive ? 0 : -1}
              type="button"
            >
              <span className="concept-journey-showcase-number">0{index + 1}</span>
              <span className="concept-journey-showcase-tab-copy">
                <span className="concept-journey-showcase-name">{option.title}</span>
                {isActive ? <small>{option.summary}</small> : null}
              </span>
            </button>
          );
        })}
      </div>

      <div
        aria-labelledby={`journey-feature-tab-${activeIndex}`}
        aria-roledescription="slide"
        className="concept-journey-showcase-panel"
        id="journey-feature-panel"
        aria-live="off"
        role="tabpanel"
        tabIndex={0}
      >
        <Image
          alt={activeOption.alt}
          className="concept-journey-showcase-image"
          fill
          key={activeOption.image}
          sizes="(max-width: 760px) 100vw, 68vw"
          src={activeOption.image}
          style={{ objectPosition: homepageJourneys[activeIndex]?.image.focalPoint || "center" }}
        />
        <div aria-hidden="true" className="concept-journey-showcase-count">0{activeIndex + 1}<span />0{journeyOptions.length}</div>
        <button
          aria-label={isAutoPlaying ? "Pause automatic journey rotation" : "Play automatic journey rotation"}
          aria-pressed={!isAutoPlaying}
          className="concept-journey-showcase-toggle"
          onClick={() => setIsAutoPlaying((current) => !current)}
          type="button"
        >
          {isAutoPlaying ? <Pause size={15} strokeWidth={1.6} /> : <Play size={15} strokeWidth={1.6} />}
        </button>
        <div className="concept-journey-showcase-feature">
          <div>
            <h3>{activeOption.title}</h3>
            <p>{activeOption.summary}</p>
          </div>
          <Link aria-label={`Explore ${activeOption.title}`} href={activeOption.href}>
            <ArrowUpRight size={20} strokeWidth={1.5} />
          </Link>
        </div>
        <div aria-hidden="true" className="concept-journey-showcase-progress"><span style={{ width: `${((activeIndex + 1) / journeyOptions.length) * 100}%` }} /></div>
      </div>
    </div>
  );
}

const destinationStoryCopy: Record<string, { headline: string; description: string; landscape: string }> = {
  jawai: {
    headline: "Granite, leopards and silence after dusk.",
    description: "A landscape of ancient rock and quiet valleys where leopards move unseen. Days unfold slowly; evenings belong to the wild.",
    landscape: "Granite hills, seasonal rivers, thornveld and rural hamlets shape both wildlife and human stories."
  },
  ranthambhore: {
    headline: "Tigers beneath a forest of forgotten walls.",
    description: "Lakes, dry woodland and the weathered ramparts of a hill fort create one of India’s most layered wildlife stages.",
    landscape: "Ancient ruins, open lakes, forest tracks and rocky escarpments give every drive a cinematic sense of place."
  },
  "spiti-valley": {
    headline: "Snow leopards at the edge of the sky.",
    description: "High-altitude valleys reward patience with distant movement, immense scale and the quiet drama of winter tracking.",
    landscape: "Cold desert, snowbound ridges, remote villages and vast Himalayan horizons define the experience."
  },
  singalila: {
    headline: "Red pandas within the cloud forest.",
    description: "Moss, bamboo and shifting mountain mist turn every careful step through Singalila into an intimate forest encounter.",
    landscape: "Temperate forest, rhododendron slopes and high ridgelines create a close, atmospheric wildlife setting."
  },
  bandhavgarh: {
    headline: "Tiger country, written in sal and stone.",
    description: "Dense forest opens into meadows and old pathways, revealing a landscape shaped equally by wildlife and history.",
    landscape: "Sal woodland, grassland clearings, rocky plateaus and ancient caves form a compact, richly textured reserve."
  },
  kanha: {
    headline: "Meadows, barasingha and the long forest light.",
    description: "Kanha’s broad grasslands and sal forests invite unhurried observation, from rare deer to patient predator tracking.",
    landscape: "Open maidans, forest corridors, streams and gentle plateaus create generous environmental compositions."
  }
};

const speciesStoryMeta: Record<string, { name: string; story: string; behaviour: string }> = {
  jawai: {
    name: "Leopard",
    story: "Elusive, adaptable and remarkably at ease among Jawai’s granite outcrops, the leopard is revealed through tracks, silhouettes and patient observation rather than hurried sightings.",
    behaviour: "Rock-dwelling leopards"
  },
  ranthambhore: {
    name: "Bengal Tiger",
    story: "The Bengal tiger moves between lakes, dry forest and ancient ruins with an authority that transforms every alarm call, track and pause into part of a larger story.",
    behaviour: "Territory and waterhole behaviour"
  },
  "spiti-valley": {
    name: "Snow Leopard",
    story: "Built for altitude and almost invisible against the mountains, the snow leopard asks for slow tracking, distant observation and an appreciation of the entire Himalayan ecosystem.",
    behaviour: "Winter movement and tracking"
  },
  singalila: {
    name: "Red Panda",
    story: "A quiet specialist of bamboo and cloud forest, the red panda rewards careful walking and close attention to feeding signs, canopy movement and changing mountain light.",
    behaviour: "Canopy movement and feeding"
  },
  bandhavgarh: {
    name: "Tiger",
    story: "In Bandhavgarh’s compact mosaic of sal forest, meadow and stone, tigers can be understood as individuals—through territories, family histories and changing seasonal routines.",
    behaviour: "Individual territories and family lines"
  },
  kanha: {
    name: "Barasingha",
    story: "Kanha’s hard-ground barasingha is a conservation story written across open meadows: graceful herds, seasonal courtship and the recovery of a species once close to extinction.",
    behaviour: "Herd life and conservation recovery"
  }
};

const destinationStories = ["jawai", "ranthambhore", "spiti-valley", "singalila", "bandhavgarh", "kanha"]
  .map((slug) => destinations.find((destination) => destination.slug === slug))
  .filter((destination): destination is (typeof destinations)[number] => Boolean(destination));

const homepageSpeciesStories = ["jawai", "bandhavgarh", "singalila"]
  .map((slug) => destinationStories.find((destination) => destination.slug === slug))
  .filter((destination): destination is (typeof destinations)[number] => Boolean(destination));

const expeditionRegions: Record<string, string> = {
  "snow-leopard-photography-expedition": "India",
  "corbett-wildlife-photography-expedition": "India",
  "tadoba-wildlife-photography-expedition": "India",
  "kanha-wildlife-photography-expedition": "India",
  "laikipia-black-leopard-expedition": "Africa",
  "svalbard-expedition": "Polar",
  "the-pantanal-wetlands": "South America"
};

const expeditionLocations: Record<string, string> = {
  "snow-leopard-photography-expedition": "Spiti Valley, Himachal Pradesh",
  "corbett-wildlife-photography-expedition": "Corbett, Uttarakhand",
  "tadoba-wildlife-photography-expedition": "Tadoba, Maharashtra",
  "kanha-wildlife-photography-expedition": "Kanha, India",
  "bharatpur-photography-expedition": "Keoladeo, Rajasthan",
  "panna-photography-expedition": "Panna, Madhya Pradesh",
  "ranthambhore-photography-expedition": "Ranthambhore, Rajasthan",
  "laikipia-black-leopard-expedition": "Laikipia, Kenya",
  "svalbard-expedition": "Svalbard, Norway",
  "the-pantanal-wetlands": "Pantanal, Brazil"
};

const privateAviationMenuImage: ImageAsset = {
  src: "/assets/safari-crafters/amer-fort-original-scaled-31b56cd7.jpg",
  alt: "Amer Fort in Jaipur",
  credit: "Safari Crafters archive"
};

const storeMenuImage: ImageAsset = {
  src: "/assets/store/ghosts-of-the-granite-hills-book.jpg",
  alt: "Ghosts of the Granite Hills red clothbound photographic book on granite stone",
  credit: "Safari Crafters archive"
};

const defaultHeroLines = [
  {
    lead: "In pursuit",
    rest: "of",
    accent: "Stillness."
  },
  {
    lead: "Where rare moments",
    rest: "unfold",
    accent: "Beautifully."
  },
  {
    lead: "For sightings",
    rest: "few ever",
    accent: "Frame."
  },
  {
    lead: "Luxury beyond",
    rest: "the",
    accent: "Trail."
  },
  {
    lead: "Crafted for",
    rest: "rare",
    accent: "Encounters."
  }
];
const heroLines = homepage?.heroLines?.length ? homepage.heroLines : homepage ? [{lead: homepage.title, rest: "", accent: ""}] : defaultHeroLines;
const homepageHeroImage = homepage?.heroMedia?.posterImage || heroJourney.image;


const primaryMenuItems = [
  {
    key: "journeys",
    label: "Private Journeys",
    href: "/journeys",
    image: heroJourney.image
  },
  {
    key: "photo-expeditions",
    label: "Photography Tours",
    href: "/photo-expeditions",
    image: photoExpedition.image
  },
  {
    key: "photography-workshop",
    label: "Photography Workshop",
    href: "/photography-workshop",
    image: photoExpedition.image
  },
  {
    key: "guided-bespoke-safaris",
    label: "Bespoke Safaris",
    href: "/guided-bespoke-safaris",
    image: {
      src: "/assets/safari-crafters/laipikia-001e24e7.jpg",
      alt: "Black leopard walking through the Laikipia landscape",
      credit: "Safari Crafters archive"
    }
  },
  {
    key: "destinations",
    label: "Destinations",
    href: "/destinations",
    image: featuredDestination.image
  },
  {
    key: "mice",
    label: "Corporate & MICE",
    href: "/mice",
    image: {
      src: "/assets/destinations/kanha/field-photographs/8a6eba1b2e6a.webp",
      alt: "A safari vehicle travelling through sunlit forest in Kanha, India"
    }
  },
  {
    key: "private-aviation",
    label: "Private Jet",
    href: "/private-aviation",
    image: privateAviationMenuImage
  },
  {
    key: "store",
    label: "Store",
    href: "/store",
    image: storeMenuImage
  }
];

const secondaryMenuItems = [
  { key: "journal", label: "Journal", href: "/journal" },
  { key: "reviews", label: "Guest Notes", href: "/reviews" },
  { key: "conservation-commitment", label: "Conservation", href: "/conservation-commitment" },
  { key: "about", label: "About", href: "/about" },
  { key: "contact", label: "Contact", href: "/contact" }
];

export function ConceptExperience() {
  const [activeMenuKey, setActiveMenuKey] = useState(primaryMenuItems[0].key);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [isNavVisible, setIsNavVisible] = useState(true);
  const [navSection, setNavSection] = useState("The wild, considered");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeHeroLine, setActiveHeroLine] = useState(0);
  const HeroLine = homepage ? "h1" : "div";
  const [activeDestinationIndex, setActiveDestinationIndex] = useState(0);
  const [expeditionFilter, setExpeditionFilter] = useState("India");
  const [activeExpeditionSlug, setActiveExpeditionSlug] = useState(expeditions[0].slug);
  const [canPlayHeroVideo, setCanPlayHeroVideo] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const departureBoardRef = useRef<HTMLDivElement>(null);
  const departureBoardPausedRef = useRef(false);
  const lastScrollYRef = useRef(0);
  const activeDestination = destinationStories[activeDestinationIndex];
  const activeDestinationStory = destinationStoryCopy[activeDestination.slug];
  const activeSpeciesStory = speciesStoryMeta[activeDestination.slug];
  const filteredExpeditions = expeditionFilter === "All"
    ? expeditions
    : expeditions.filter((expedition) => expeditionRegions[expedition.slug] === expeditionFilter);
  const activeExpedition = filteredExpeditions.find((expedition) => expedition.slug === activeExpeditionSlug) ?? filteredExpeditions[0];
  const scheduledExpeditions = expeditions.filter(item=>upcomingDepartures(item).length).sort((a,b)=>upcomingDepartures(a)[0].date.localeCompare(upcomingDepartures(b)[0].date));
  const scheduledDepartureKey = scheduledExpeditions.map((expedition) => expedition.slug).join("|");

  useEffect(() => {
    if (scheduledExpeditions.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      const rail = departureBoardRef.current;
      if (!rail || departureBoardPausedRef.current) return;
      const card = rail.querySelector<HTMLElement>(".concept-expedition-board-card");
      const step = (card?.offsetWidth || rail.clientWidth * .78) + 18;
      const atEnd = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - step * .55;
      rail.scrollTo({ left: atEnd ? 0 : rail.scrollLeft + step, behavior: "smooth" });
    }, 4200);
    return () => window.clearInterval(timer);
  }, [scheduledDepartureKey]);

  const showPreviousDestination = () => {
    setActiveDestinationIndex((current) => (current - 1 + destinationStories.length) % destinationStories.length);
  };

  const showNextDestination = () => {
    setActiveDestinationIndex((current) => (current + 1) % destinationStories.length);
  };

  useEffect(() => {
    const connection = (navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }).connection;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const constrained = connection?.saveData || ["slow-2g", "2g"].includes(connection?.effectiveType || "");
    setCanPlayHeroVideo(!reducedMotion && !constrained);
  }, []);

  useEffect(() => {
    if (heroLines.length < 2) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let interval: number | undefined;
    const syncRotation = () => {
      window.clearInterval(interval);
      if (reducedMotion.matches) {
        setActiveHeroLine(0);
        return;
      }
      interval = window.setInterval(() => {
        setActiveHeroLine((current) => (current + 1) % heroLines.length);
      }, 6200);
    };
    syncRotation();
    reducedMotion.addEventListener("change", syncRotation);
    return () => {
      reducedMotion.removeEventListener("change", syncRotation);
      window.clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const nextY = Math.max(window.scrollY, 0);
      const previousY = lastScrollYRef.current;
      const delta = nextY - previousY;

      setHasScrolled(nextY > 56);
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(scrollable > 0 ? Math.min(100, Math.round((nextY / scrollable) * 100)) : 0);

      if (nextY < 96 || isMenuOpen) {
        setIsNavVisible(true);
      } else if (Math.abs(delta) > 6) {
        setIsNavVisible(delta < 0);
      }

      const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-nav-label]"));
      const current = sections.reduce<HTMLElement | null>((match, section) => {
        return section.getBoundingClientRect().top <= 180 ? section : match;
      }, null);
      setNavSection(current?.dataset.navLabel ?? "The wild, considered");
      lastScrollYRef.current = nextY;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const revealItems = Array.from(document.querySelectorAll<HTMLElement>("[data-concept-reveal]"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        (entry.target as HTMLElement).classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -10%", threshold: 0.08 });

    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      const buildExpansions = (scale: number, scrub: number, start: string) => {
        gsap.utils.toArray<HTMLElement>("[data-scroll-expand]").forEach((frame) => {
          gsap.fromTo(frame,
            { scale, borderRadius: "18px", transformOrigin: "50% 50%" },
            {
              scale: 1,
              borderRadius: "4px",
              ease: "none",
              scrollTrigger: {
                trigger: frame,
                start,
                end: "top 22%",
                scrub,
                invalidateOnRefresh: true
              }
            }
          );
        });
      };

      media.add("(min-width: 721px)", () => buildExpansions(0.94, 1.05, "top 92%"));
      media.add("(max-width: 720px)", () => buildExpansions(0.975, 0.65, "top 94%"));
    });

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh, { once: true });

    return () => {
      window.removeEventListener("load", refresh);
      media.revert();
      context.revert();
    };
  }, []);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const focusableSelector = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        return;
      }

      if (event.key !== "Tab" || !menuRef.current) return;
      const focusable = Array.from(menuRef.current.querySelectorAll<HTMLElement>(focusableSelector)).filter(
        (element) => element.getClientRects().length > 0
      );
      const first = focusable[0];
      const last = focusable.at(-1);
      if (!first || !last) return;
      const currentIndex = focusable.indexOf(document.activeElement as HTMLElement);
      const nextIndex = event.shiftKey
        ? (currentIndex <= 0 ? focusable.length - 1 : currentIndex - 1)
        : (currentIndex < 0 || currentIndex === focusable.length - 1 ? 0 : currentIndex + 1);
      event.preventDefault();
      focusable[nextIndex].focus();
    };

    const onFocusIn = (event: FocusEvent) => {
      if (menuRef.current?.contains(event.target as Node)) return;
      menuRef.current?.querySelector<HTMLElement>(".concept-menu-close")?.focus();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("focusin", onFocusIn);
    requestAnimationFrame(() => menuRef.current?.querySelector<HTMLElement>(".concept-menu-close")?.focus());

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("focusin", onFocusIn);
      menuButtonRef.current?.focus();
    };
  }, [isMenuOpen]);

  return (
    <div className="concept-page">
      <div
        className={`concept-hero-nav${hasScrolled ? " is-scrolled" : ""}${isNavVisible ? "" : " is-hidden"}`}
        style={{ "--nav-progress": `${scrollProgress}%` } as React.CSSProperties}
        aria-label="Concept navigation preview"
      >
        <BrandMark className="concept-brandmark" />
        <span className="concept-nav-context" aria-live="polite">{navSection}</span>
        <Link className="concept-nav-cta" href="/plan">
          Plan a Journey
        </Link>
        <button
          ref={menuButtonRef}
          className="concept-menu-button"
          type="button"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="concept-full-menu"
          onClick={() => setIsMenuOpen((current) => !current)}
        >
          <Menu size={18} />
        </button>
      </div>
      <section className="concept-hero" aria-label="Safari Crafters luxury concept" data-nav-label="The wild, considered">
        <Image
          className="concept-hero-media concept-hero-poster"
          src={homepageHeroImage.src}
          alt={homepageHeroImage.alt}
          fill
          priority
          loading="eager"
          sizes="100vw"
        />
        {canPlayHeroVideo && (homepage ? homepage.heroMedia?.type === "video" && homepage.heroMedia.videoMp4 : true) ? (
          <video
            className="concept-hero-media"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={homepageHeroImage.src}
            aria-label={homepageHeroImage.alt}
          >
            {!homepage ? <source
              src="/assets/safari-crafters/safari-crafters-mobile.mp4"
              media="(max-width: 767px)"
              type="video/mp4"
            /> : null}
            <source src={homepage?.heroMedia?.videoMp4 || "/assets/safari-crafters/safari-crafters.mp4"} type="video/mp4" />
          </video>
        ) : null}
        <div className="concept-hero-shade" />
        <div className="concept-hero-grid">
          <div className="concept-hero-copy">
            <HeroLine
              key={activeHeroLine}
              className={heroLines[activeHeroLine].lead.length > 16 ? "concept-hero-line is-long" : "concept-hero-line"}
            >
              <span className="concept-hero-line-main">{heroLines[activeHeroLine].lead}</span>
              <br />
              <span className="concept-hero-line-sub">{heroLines[activeHeroLine].rest}</span>
              {" "}
              <span className="concept-hero-line-accent">{heroLines[activeHeroLine].accent}</span>
            </HeroLine>
            {!homepage && (
              <h1 className="concept-hero-seo-title">Private luxury wildlife safaris in India, Africa &amp; beyond</h1>
            )}
            {homepage?.copy ? <p>{homepage.copy}</p> : null}
          </div>
          <div className="concept-hero-dossier" hidden>
            <span>Featured route</span>
            <h2>{heroJourney.title}</h2>
            <p>{heroJourney.destinations.slice(0, 4).join(" / ")}</p>
            <Link href={`/journeys/${heroJourney.slug}`}>
              View journey <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <div
        ref={menuRef}
        className={isMenuOpen ? "concept-full-menu is-open" : "concept-full-menu"}
        id="concept-full-menu"
        aria-hidden={!isMenuOpen}
        aria-modal={isMenuOpen ? "true" : undefined}
        role="dialog"
      >
        <div className="concept-full-menu-top">
          <BrandMark className="concept-brandmark" />
          <button
            className="concept-menu-close"
            type="button"
            aria-label="Close menu"
            onClick={() => setIsMenuOpen(false)}
          >
            <X size={18} />
            <span>Close</span>
          </button>
        </div>
        <div className="concept-full-menu-grid">
          <div className="concept-full-menu-navigation">
            <nav className="concept-full-menu-list" aria-label="Primary site menu">
              {primaryMenuItems.map((item) => (
                <Link
                  href={item.href}
                  className="concept-full-menu-row"
                  key={item.href}
                  data-menu-item={item.key}
                  data-active={activeMenuKey === item.key ? "true" : undefined}
                  onClick={() => setIsMenuOpen(false)}
                  onFocus={() => setActiveMenuKey(item.key)}
                  onPointerEnter={() => setActiveMenuKey(item.key)}
                >
                  <span className="concept-full-menu-title">{item.label}</span>
                  <MoveRight size={24} aria-hidden="true" />
                </Link>
              ))}
            </nav>

            <Link className="concept-full-menu-plan" href="/plan" onClick={() => setIsMenuOpen(false)}>
              <span>Plan a Journey</span>
              <MoveRight size={20} aria-hidden="true" />
            </Link>

            <nav className="concept-full-menu-secondary" aria-label="More from Safari Crafters">
              {secondaryMenuItems.map((item) => (
                <Link href={item.href} key={item.href} onClick={() => setIsMenuOpen(false)}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
          <aside className="concept-full-menu-image">
            <div className="concept-full-menu-image-stack" aria-hidden="true">
              {primaryMenuItems.map((item) => (
                <Image
                  src={item.image.src}
                  alt=""
                  width={1200}
                  height={1600}
                  sizes="40vw"
                  className={activeMenuKey === item.key ? "is-active" : ""}
                  data-menu-image={item.key}
                  key={item.key}
                />
              ))}
            </div>
          </aside>
        </div>
      </div>

      <section className="concept-story-proof" aria-labelledby="homepage-story-title" data-nav-label="Our story">
        <div className="concept-story-proof-intro">
          <div>
            <p>Our story</p>
            <h2 id="homepage-story-title">Informed by <em>intention,</em><br />guided by <em>experience.</em></h2>
          </div>
          <div className="concept-story-proof-copy">
            <p>
              Safari Crafters brings together wildlife knowledge, photography and
              thoughtful travel planning—working with trusted naturalists and local
              partners across the places in which we operate.
            </p>
            <Link href="/about">Discover our story <ArrowRight size={16} strokeWidth={1.25} /></Link>
          </div>
        </div>
        <aside className="concept-legacy-ledger" aria-label="Safari Crafters experience">
          <p>Our experience, measured quietly</p>
          <dl>
            <div>
              <dt><CountUp value={75} /></dt>
              <dd>Years of combined expertise</dd>
            </div>
            <div>
              <dt><CountUp value={24} /></dt>
              <dd>Countries across our network</dd>
            </div>
            <div>
              <dt><CountUp value={6000} /></dt>
              <dd>Guests hosted</dd>
            </div>
            <div>
              <dt><CountUp value={450} /></dt>
              <dd>Journeys privately crafted</dd>
            </div>
          </dl>
        </aside>
      </section>

      <section className="concept-journey-types" id="ways-to-journey" aria-labelledby="journey-types-title" data-nav-label="Ways to travel">
        <div className="concept-journey-types-heading">
          <p className="concept-journey-types-eyebrow">Our experiences</p>
          <h2 id="journey-types-title">Ways to Travel with Safari Crafters</h2>
        </div>
        <div className="concept-journey-types-grid">
          {journeyTypeOptions.map((option, index) => (
            <Link
              className={`concept-journey-type-card${index === 0 ? " concept-journey-type-featured" : index === 1 ? " concept-journey-type-priority" : ""}`}
              href={option.href}
              key={option.title}
            >
              <Image src={option.image} alt={option.alt} fill sizes="(max-width: 760px) 100vw, 50vw" />
              <span className="concept-journey-type-copy">
                <span>
                    <h3 className="concept-journey-type-title">{option.title}</h3>
                  <small>{option.summary}</small>
                </span>
                <span className="concept-journey-type-arrow" aria-hidden="true"><ArrowUpRight size={19} /></span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {showHomepageWildestPlaces ? <section className="concept-wildest-places" aria-labelledby="wildest-places-title" data-nav-label="The world’s wildest places">
        <h2 id="wildest-places-title">
          From India <em>to</em><br />
          <em>the</em> world&apos;s<br />
          wildest places.
        </h2>
        <div className="concept-wildest-places-copy">
          <p>
            A wildlife experience relies heavily on choices. Where you stay matters. So
            does the reserve, the season, the safari zone, the guide, the timing of each
            drive and the amount of time you spend in the field. These details can make
            or mar your trip.
          </p>
          <p>
            We bring together our experts&apos; combined wildlife knowledge, photography
            experience and detailed travel planning to make the right decisions for you,
            with thought and care.
          </p>
          <p>
            We do not begin with a package and fit you into it. We begin with you,
            understand what you want from your journey and build everything around you.
          </p>
        </div>
      </section> : null}


      {homepageJourneys.length ? <section className="journey-collection" aria-labelledby="private-journey-collection-title" data-nav-label="Journeys to begin with">
        <header className="journey-collection-heading">
          <div><p className="journey-collection-eyebrow">A few journeys to begin with</p><h2 id="private-journey-collection-title">Find the place that <em>calls to you.</em></h2></div>
          <div className="journey-collection-intro"><Link href="/journeys">View all journeys <ArrowUpRight size={17} /></Link></div>
        </header>
        <JourneyCollectionShowcase />
      </section> : null}

      {showHomepageSpeciesEditorial ? <section className="concept-species-editorial" aria-labelledby="species-chapter-title" data-nav-label="Species stories">
        <header className="concept-species-editorial-header">
          <div>
            <p>Species-led storytelling</p>
            <h2 id="species-chapter-title">Follow the animal.<br />Understand its world.</h2>
          </div>
          <p>
            These journeys begin with behaviour rather than a checklist—returning to the
            same landscape long enough to recognise individuals, patterns and change.
          </p>
        </header>
        <div className="concept-species-stories">
          {homepageSpeciesStories.map((destination) => {
            const species = speciesStoryMeta[destination.slug];
            return (
              <article className="concept-species-story" key={destination.slug}>
                <Link className="concept-species-story-image" href={`/destinations/${destination.slug}`}>
                  <Image
                    src={destination.image.src}
                    alt={destination.image.alt}
                    fill
                    sizes="(max-width: 720px) 100vw, 33vw"
                  />
                </Link>
                <div className="concept-species-story-copy">
                  <p>{destination.title}, India</p>
                  <h3>{species.name}</h3>
                  <span>{species.behaviour}</span>
                  <Link href={`/destinations/${destination.slug}`}>
                    Enter the story <ArrowRight size={16} strokeWidth={1.25} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section> : null}

      {showHomepagePhotographicWorlds ? <section className="concept-journey-cinema" aria-labelledby="kanha-cinema-title" data-nav-label="Private journeys">
        <aside className="concept-cinema-rail" aria-label={`${expeditionLocations[activeExpedition.slug]} expedition`}>
          <span>Safari Crafters</span>
          <h2 id="kanha-cinema-title">{(expeditionLocations[activeExpedition.slug] || activeExpedition.title).split(",")[0]}</h2>
          <small>Photographic worlds</small>
        </aside>
        <nav className="concept-cinema-filters" aria-label="Choose a photographic world">
          <span>Choose a photographic world</span>
          {["India", "Africa", "Polar", "South America"].map((filter) => (
            <button
              className={filter === expeditionFilter ? "is-active" : ""}
              type="button"
              aria-pressed={filter === expeditionFilter}
              onClick={() => {
                setExpeditionFilter(filter);
                const first = expeditions.find((item) => expeditionRegions[item.slug] === filter);
                if (first) setActiveExpeditionSlug(first.slug);
              }}
              key={filter}
            >{filter}</button>
          ))}
        </nav>
        <figure className="concept-cinema-frame">
          <Image
            key={activeExpedition.slug}
            src={activeExpedition.image.src}
            alt={activeExpedition.image.alt}
            fill
            sizes="(max-width: 760px) 100vw, 88vw"
          />
          <figcaption>Signature Photography Tours · {expeditionFilter}</figcaption>
        </figure>
        <div className="concept-cinema-ledger">
          <dl>
            <div><dt>Departure</dt><dd>{departureLabel(upcomingDepartures(activeExpedition)[0])}</dd></div>
            <div><dt>Duration</dt><dd>{activeExpedition.duration ?? "By private arrangement"}</dd></div>
            <div><dt>In focus</dt><dd>{activeExpedition.slug === photoExpedition.slug ? "7 wildlife safaris" : activeExpedition.species}</dd></div>
          </dl>
          <Link href={`/photo-expeditions/${activeExpedition.slug}`}>
            View the expedition <ArrowRight size={17} strokeWidth={1.2} />
          </Link>
        </div>
      </section> : null}

      {scheduledExpeditions.length ? <section className="concept-field-notes concept-expedition-calendar concept-expedition-board-section" aria-labelledby="expedition-calendar-title" data-nav-label="Photography Tours">
        <div className="concept-field-notes-header">
          <div>
            <p>Fixed-date departures</p>
            <h2 id="expedition-calendar-title">Upcoming Wildlife Photography Tours</h2>
          </div>
          <Link className="concept-text-link" href="/photo-expeditions">
            View all expeditions <ArrowUpRight size={15} />
          </Link>
        </div>
        <div
          ref={departureBoardRef}
          className="concept-expedition-board"
          aria-label="Upcoming photography tours"
          onMouseEnter={() => { departureBoardPausedRef.current = true; }}
          onMouseLeave={() => { departureBoardPausedRef.current = false; }}
          onFocusCapture={() => { departureBoardPausedRef.current = true; }}
          onBlurCapture={() => { departureBoardPausedRef.current = false; }}
          onPointerDown={() => { departureBoardPausedRef.current = true; }}
        >
          {scheduledExpeditions.map((expedition) => {
            const nextDeparture = upcomingDepartures(expedition)[0];
            const place = (expeditionLocations[expedition.slug] || expedition.title.replace(/ Wildlife Photography Expedition$| Photography Expedition$| Expedition$/, "")).split(",")[0];
            return <Link className="concept-expedition-board-card" href={`/photo-expeditions/${expedition.slug}`} key={expedition.slug}>
              <figure><Image src={expedition.image.src} alt={expedition.image.alt} fill sizes="(max-width: 720px) 82vw, 390px" style={{ objectPosition: expedition.image.focalPoint || "center" }} /></figure>
              <div className="concept-expedition-board-copy">
                <h3>{place}</h3>
                <time dateTime={nextDeparture.date}>{departureLabel(nextDeparture)}</time>
                {nextDeparture.status === "Full" && expedition.enquiryDeparture && <span className="concept-expedition-board-status">{nextDeparture.date.slice(0, 4)} - Sold Out; {expedition.enquiryDeparture.match(/20\d{2}/)?.[0]} - Booking Open</span>}
                <span className="concept-expedition-board-meta">{expedition.duration || `${expedition.days.length} days`} · {expeditionLocations[expedition.slug] || expedition.route}</span>
                <strong>View expedition <ArrowUpRight size={16} /></strong>
              </div>
            </Link>;
          })}
        </div>
      </section> : null}

      {showHomepageCorporateJourneys ? <MiceSection /> : null}

      {showHomepagePrivateAviation ? <section className="concept-private-aviation" aria-labelledby="private-aviation-title" data-nav-label="Private jet safaris" data-concept-reveal>
        <div className="concept-private-aviation-panel">
          <div className="concept-private-aviation-copy">
            <p className="concept-private-aviation-eyebrow">Private Jet Safaris</p>
            <h2 id="private-aviation-title">The wild, within <em className="editorial-accent">reach.</em></h2>
            <p className="concept-private-aviation-summary">
              Dedicated aircraft and seamless routing bring distant landscapes closer.
            </p>
            <p className="concept-private-aviation-points" aria-label="Private jet safari benefits">
              <span>Private aircraft</span>
              <span>Remote wilderness</span>
              <span>Seamless routing</span>
            </p>
            <Link className="concept-text-link" href="/private-aviation">
              Explore private jet safaris <ArrowUpRight size={15} />
            </Link>
          </div>
          <figure className="concept-private-aviation-image">
            <Image
              src="/assets/kairamya/aviation-concierge.jpg"
              alt="Safari Crafters private aircraft prepared for a remote safari journey"
              fill
              sizes="(max-width: 760px) 100vw, 58vw"
            />
          </figure>
        </div>
      </section> : null}

      {showHomepageConservation ? <section className="concept-conservation-statement" aria-labelledby="conservation-statement-title" data-nav-label="Our responsibility">
        <h2 id="conservation-statement-title">
          We practise<br />
          <em>and</em> support<br />
          responsible<br />
          tourism.
        </h2>
        <div className="concept-conservation-copy">
          <p>Wildlife travel comes with a responsibility to the wild places and the wildlife that make these journeys even possible.</p>
          <p>We favour responsible viewing, experienced local partners and conservation-aware operators. Through our wider conservation work and the Astral Foundation, we also support practical initiatives in wildlife landscapes across India.</p>
          <p>We believe responsible travel should be part of good planning. It is not an optional extra but the very foundation of our ethos.</p>
          <Link href="/conservation-commitment">
            Explore our commitment <ArrowRight size={16} strokeWidth={1.25} />
          </Link>
        </div>
      </section> : null}


      <PreferredPartners />


      <section className="concept-concierge" data-nav-label="Begin your journey" data-concept-reveal>
        <div>
          <h2>Ready when<br /><em className="editorial-accent editorial-accent-light">you are.</em></h2>
        </div>
        <div className="concept-concierge-card">
          <h3>Where would you like <em>to</em> begin?</h3>
          <div className="concept-choice-row">
            <Link href="/plan?region=India">
              <span>India</span>
            </Link>
            <Link href="/plan?region=Africa">
              <span>Africa</span>
            </Link>
            <Link href="/plan?region=South%20%26%20Central%20America">
              <span>South &amp; Central America</span>
            </Link>
            <Link href="/plan?region=Arctic%20%26%20Beyond">
              <span>Arctic &amp; Beyond</span>
            </Link>
            <Link href="/plan?region=Surprise%20me">
              <span>Surprise me</span>
            </Link>
            <Link className="concept-choice-contact" href="/contact">
              <span>Plan My Journey</span>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
