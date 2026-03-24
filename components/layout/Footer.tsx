import Link from "next/link";
import { Instagram, Facebook, Youtube, Music2 } from "lucide-react";
import styles from "./Footer.module.css";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Events", href: "/events" },
  { label: "Artists", href: "/artists" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
  { label: "Tickets", href: "/tickets" },
];

const upcomingEvents = [
  { label: "Tbilisi Symphony Night", href: "/events/tbilisi-symphony-night" },
  { label: "Georgian Folk & Classical Fusion", href: "/events/georgian-folk-classical" },
  { label: "International Piano Festival 2026", href: "/events/piano-festival-2026" },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.grid}>
          {/* Column 1: Logo + tagline + social */}
          <div className={styles.col}>
            <Link href="/" className={styles.logo}>
              Rami Forza
            </Link>
            <p className={styles.tagline}>
              Bringing the world&apos;s music to Georgia — and Georgia&apos;s music to the world.
            </p>
            <div className={styles.social}>
              <a
                href="https://instagram.com"
                className={styles.socialLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://facebook.com"
                className={styles.socialLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://youtube.com"
                className={styles.socialLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Watch us on YouTube"
              >
                <Youtube size={18} />
              </a>
              <a
                href="https://soundcloud.com"
                className={styles.socialLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Listen on SoundCloud"
              >
                <Music2 size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick links */}
          <div className={styles.col}>
            <h4 className={styles.colTitle}>Quick Links</h4>
            <ul className={styles.linkList}>
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.footerLink}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Upcoming events */}
          <div className={styles.col}>
            <h4 className={styles.colTitle}>Upcoming</h4>
            <ul className={styles.linkList}>
              {upcomingEvents.map((event) => (
                <li key={event.href}>
                  <Link href={event.href} className={styles.footerLink}>
                    {event.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/events" className={`btn btn--ghost ${styles.allEventsLink}`}>
              View All Events →
            </Link>
          </div>

          {/* Column 4: Contact */}
          <div className={styles.col}>
            <h4 className={styles.colTitle}>Contact</h4>
            <address className={styles.contactList}>
              <p>
                <span className={styles.contactLabel}>Address</span>
                <span>
                  14 Rustaveli Avenue<br />
                  Tbilisi 0108, Georgia
                </span>
              </p>
              <p>
                <span className={styles.contactLabel}>Email</span>
                <a href="mailto:info@ramiforza.ge" className={styles.footerLink}>
                  info@ramiforza.ge
                </a>
              </p>
              <p>
                <span className={styles.contactLabel}>Phone</span>
                <a href="tel:+99532123456" className={styles.footerLink}>
                  +995 32 123 4567
                </a>
              </p>
            </address>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className={styles.bottomBar}>
        <div className={`container ${styles.bottomInner}`}>
          <p className={styles.copyright}>
            © 2024 Rami Forza. All rights reserved.
          </p>
          <div className={styles.bottomRight}>
            <div className={styles.langToggle}>
              <button className={`${styles.langBtn} ${styles.langBtnActive}`}>EN</button>
              <span className={styles.langDivider}>/</span>
              <button className={styles.langBtn}>KA</button>
            </div>
            <Link href="/privacy" className={styles.privacyLink}>
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
