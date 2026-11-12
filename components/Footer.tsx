"use client";

import Link from "next/link";
import { site } from "@/lib/site";
import { services } from "@/lib/services";
import { locations } from "@/lib/locations";
import { Container } from "./Section";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border bg-ink-2">
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          {/* Brand + contact */}
          <div>
            <p className="font-display text-xl text-cream">
              Nick Brand <span className="text-gold">Photography</span>
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              Sydney corporate headshot &amp; personal branding photographer.
              Studios in Lane Cove and Surry Hills, on-site across Greater Sydney.
            </p>
            <address className="mt-6 space-y-1.5 text-sm not-italic text-muted">
              <p>
                {site.address.street}, {site.address.suburb}{" "}
                {site.address.state} {site.address.postcode}
              </p>
              <p>
                68 Campbell Street, Surry Hills NSW 2010 (inside{" "}
                <a
                  href="https://www.nitagallery.com.au/photo-studio"
                  className="transition-colors hover:text-gold underline underline-offset-2"
                >
                  NITA Gallery
                </a>
                )
              </p>
              <p>
                <a
                  href={`tel:${site.phoneIntl}`}
                  className="transition-colors hover:text-gold"
                >
                  {site.phone}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${site.email}`}
                  className="transition-colors hover:text-gold"
                >
                  {site.email}
                </a>
              </p>
              <p>Open {site.hours}</p>
            </address>
          </div>

          {/* Services nav */}
          <div>
            <p className="eyebrow">Services</p>
            <ul className="mt-5 space-y-2.5">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/${s.slug}`}
                    className="text-sm text-muted transition-colors hover:text-cream"
                  >
                    {s.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Areas served — all of them. `locations.slice(0, 6)` meant the
              other seven suburb pages had exactly one inbound internal link
              on the entire site, from /locations. */}
          <div>
            <p className="eyebrow">Areas We Serve</p>
            <ul className="mt-5 space-y-2.5">
              {locations.map((l) => (
                <li key={l.slug}>
                  <Link
                    href={`/locations/${l.slug}`}
                    className="text-sm text-muted transition-colors hover:text-cream"
                  >
                    {l.suburb}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/locations"
                  className="text-sm text-gold transition-colors hover:text-gold-soft"
                >
                  All Sydney locations →
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <p className="eyebrow">Company</p>
            <ul className="mt-5 space-y-2.5">
              <li>
                <Link
                  href="/portfolio"
                  className="text-sm text-muted transition-colors hover:text-cream"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-sm text-muted transition-colors hover:text-cream"
                >
                  About Nick
                </Link>
              </li>
              <li>
                <Link
                  href="/corporate-headshot-pricing-sydney"
                  className="text-sm text-muted transition-colors hover:text-cream"
                >
                  Pricing Guide
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-sm text-muted transition-colors hover:text-cream"
                >
                  Tips &amp; Guides
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="text-sm text-muted transition-colors hover:text-cream"
                >
                  FAQs
                </Link>
              </li>
              <li>
                <Link
                  href="/book"
                  className="text-sm text-muted transition-colors hover:text-cream"
                >
                  Book a Session
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-muted transition-colors hover:text-cream"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-sm text-muted transition-colors hover:text-cream"
                >
                  Terms &amp; Insurance
                </Link>
              </li>
              <li>
                <Link
                  href="/image-licensing"
                  className="text-sm text-muted transition-colors hover:text-cream"
                >
                  Image Licensing
                </Link>
              </li>
              <li>
                <a
                  href={site.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted transition-colors hover:text-cream"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href={site.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted transition-colors hover:text-cream"
                >
                  LinkedIn
                </a>
              </li>
              {site.social.google ? (
                <li>
                  <a
                    href={site.social.google}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted transition-colors hover:text-cream"
                  >
                    Google Reviews
                  </a>
                </li>
              ) : null}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-border pt-6 text-xs text-faint sm:flex-row sm:justify-between">
          <p>
            &copy; {year} {site.name}.{" "}
            <Link
              href="/image-licensing"
              className="transition-colors hover:text-cream"
            >
              All rights reserved.
            </Link>
          </p>
          <p>Corporate &amp; personal branding photography — Sydney, Australia.</p>
        </div>
      </Container>
    </footer>
  );
}