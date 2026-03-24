import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, Search, Users, Tag } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Tickets — Rami Forza",
};

const upcomingWithTickets = [
  {
    title: "Beethoven's Ninth Symphony",
    date: "7 April 2026",
    venue: "Tbilisi Concert Hall",
    priceFrom: "₾35",
    href: "#",
  },
  {
    title: "Khatia Buniatishvili: Solo Recital",
    date: "19 April 2026",
    venue: "State Conservatory, Tbilisi",
    priceFrom: "₾55",
    href: "#",
  },
  {
    title: "Tbilisi International Music Festival 2026",
    date: "14–21 June 2026",
    venue: "Multiple Venues, Tbilisi",
    priceFrom: "₾45",
    href: "#",
  },
];

const tiers = [
  {
    name: "Standard",
    description: "Full access to all performances at standard seating.",
    includes: ["Single performance entry", "Programme guide (PDF)", "Pre-show reception access"],
  },
  {
    name: "Premium",
    description: "Enhanced seating with added hospitality and priority access.",
    includes: ["Priority seating selection", "Printed programme", "Welcome reception", "Drinks included"],
  },
  {
    name: "Patron",
    description: "The ultimate experience — exclusive access and personal service.",
    includes: ["Front row seating", "Backstage artist access", "Private pre-show dinner", "Signed programme", "Year-round perks"],
  },
];

export default function TicketsPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <div className={styles.hero}>
          <div className={styles.heroBg} aria-hidden="true" />
          <div className={`container ${styles.heroContent}`}>
            <p className="eyebrow">Book Your Seat</p>
            <h1 className={styles.heroTitle}>Tickets</h1>
            <p className={styles.heroSubtitle}>
              Reserve your place at Georgia&apos;s finest classical music events.
            </p>
          </div>
        </div>

        {/* Search bar placeholder */}
        <section className={`section section--light ${styles.searchSection}`}>
          <div className="container">
            <div className={styles.searchBar}>
              <Search size={18} className={styles.searchIcon} aria-hidden="true" />
              <input
                type="search"
                placeholder="Search for an event, artist, or venue..."
                className={styles.searchInput}
                aria-label="Search events"
              />
            </div>
          </div>
        </section>

        {/* Upcoming events with tickets */}
        <section className={`section section--light ${styles.eventsSection}`}>
          <div className="container">
            <h2 className={styles.sectionTitle}>Upcoming Events</h2>
            <div className={styles.eventsList}>
              {upcomingWithTickets.map((event) => (
                <div key={event.title} className={styles.eventRow}>
                  <div className={styles.eventInfo}>
                    <h3 className={styles.eventName}>{event.title}</h3>
                    <div className={styles.eventMeta}>
                      <span className={styles.eventDate}>{event.date}</span>
                      <span className={styles.eventDot} aria-hidden="true">·</span>
                      <span className={styles.eventVenue}>{event.venue}</span>
                    </div>
                  </div>
                  <div className={styles.eventRight}>
                    <span className={styles.eventPrice}>From {event.priceFrom}</span>
                    <a
                      href={event.href}
                      className={`btn btn--primary ${styles.buyBtn}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Buy Tickets
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
            <div className={styles.allEventsLink}>
              <Link href="/events" className="btn btn--ghost">
                View All Events →
              </Link>
            </div>
          </div>
        </section>

        {/* Ticket tiers */}
        <section className={`section section--dark ${styles.tiersSection}`}>
          <div className="container">
            <p className="eyebrow">Ticket Categories</p>
            <h2 className={styles.tiersTitle}>Choose Your Experience</h2>
            <div className={styles.tiersGrid}>
              {tiers.map((tier) => (
                <div key={tier.name} className={styles.tierCard}>
                  <span className={styles.tierIcon} aria-hidden="true">
                    <Tag size={22} strokeWidth={1.5} />
                  </span>
                  <h3 className={styles.tierName}>{tier.name}</h3>
                  <p className={styles.tierDesc}>{tier.description}</p>
                  <ul className={styles.tierList}>
                    {tier.includes.map((item) => (
                      <li key={item} className={styles.tierItem}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Group booking */}
        <section className={`section section--light ${styles.groupSection}`}>
          <div className={`container ${styles.groupInner}`}>
            <span className={styles.groupIcon} aria-hidden="true">
              <Users size={36} strokeWidth={1.5} />
            </span>
            <div className={styles.groupText}>
              <h2 className={styles.groupTitle}>Group &amp; Corporate Bookings</h2>
              <p className={styles.groupDesc}>
                Planning an evening for your team, clients, or a special occasion? Groups of 10 or
                more are eligible for discounted rates and personalised hospitality packages.
              </p>
            </div>
            <Link href="/contact" className="btn btn--secondary">
              Enquire Now
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
