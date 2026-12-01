import Link from "next/link";
import { socialLinks } from '@/lib/quick-actions';
import {FooterCookiePreferences} from '@/components/FooterCookiePreferences';
import { Facebook, Instagram, Mail, MessageCircle } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import "./Footer.css";

const exploreLinks = [
  { label: "Destinations", href: "/destinations" },
  { label: "Journeys", href: "/journeys" },
  { label: "The Journal", href: "/journal" },
  { label: "Store", href: "/store" }
];

const atlasLinks = [
  { label: "India Atlas", href: "/destinations/india" },
  { label: "Africa Atlas", href: "/destinations/africa" },
  { label: "Americas Atlas", href: "/destinations/americas" },
  { label: "Arctic & Beyond", href: "/destinations/arctic-beyond" }
];

const travelStyleLinks = [
  { label: "Private Journeys", href: "/journeys" },
  { label: "Photography Tours", href: "/photo-expeditions" },
  { label: "Bespoke Safaris", href: "/guided-bespoke-safaris" },
  { label: "Corporate & MICE", href: "/mice" },
  { label: "Private Jet Safaris", href: "/private-aviation" }
];

const planLinks = [
  { label: "Begin Planning", href: "/plan" },
  { label: "Our Specialists", href: "/specialists" },
  { label: "Contact Us", href: "/contact" }
];

const companyLinks = [
  { label: "About", href: "/about" },
  { label: "Conservation", href: "/conservation-commitment" },
  { label: "Guest Notes", href: "/reviews" }
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-journey-cta">
        <div>
          <p className="eyebrow">A journey of your own</p>
          <h2>Begin with a <em className="editorial-accent editorial-accent-light">conversation.</em></h2>
          <p className="footer-journey-cta-copy">
            Tell us what you hope to see, when you would like to travel and how you like to explore. Our specialists will shape a private journey around you.
          </p>
        </div>
        <Link href="/plan">Begin a Private Journey <span aria-hidden="true">↗</span></Link>
      </div>
      <div className="container footer-grid">
        <div>
          <BrandMark className="footer-wordmark" />
          <p>
            Private safari journeys, photography tours and field notes from places where
            the wild still breathes freely.
          </p>
          <div className="footer-icons" aria-label="Social and contact links">
            <Link href="mailto:info@safaricrafters.com" aria-label="Email Safari Crafters">
              <Mail size={18} />
            </Link>
            <Link href="/contact" aria-label="Contact Safari Crafters">
              <MessageCircle size={18} />
            </Link>
            <a
              href={socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Safari Crafters on Instagram (opens in a new tab)"
            >
              <Instagram size={18} />
            </a>
            <a
              href={socialLinks.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Safari Crafters on Facebook (opens in a new tab)"
            >
              <Facebook size={18} />
            </a>
          </div>
        </div>
        <div>
          <h2>Travel Styles</h2>
          {travelStyleLinks.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
        <div>
          <h2>Explore</h2>
          {exploreLinks.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
        <div>
          <h2>Regional Atlases</h2>
          {atlasLinks.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
        <div>
          <h2>Plan</h2>
          {planLinks.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
        <div>
          <h2>Company</h2>
          {companyLinks.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 Safari Crafters.</span>
        <span>
          <Link href="/legal/privacy">Privacy</Link> ·{" "}
          <Link href="/legal/cookies">Cookies</Link>
          {" · "}<FooterCookiePreferences/>
        </span>
      </div>
    </footer>
  );
}
