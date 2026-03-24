import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import EventCard from "@/components/events/EventCard";
import styles from "./page.module.css";

export async function generateStaticParams() {
  return [{ slug: "tbilisi-international-music-festival-2026" }];
}

export const metadata: Metadata = {
  title: "Tbilisi International Music Festival 2026 — Rami Forza",
};

const programItems = [
  {
    id: "opening",
    title: "Opening Night — Symphonic Gala",
    details:
      "The festival opens with a spectacular gala featuring the Tbilisi Symphony Orchestra performing Tchaikovsky's Symphony No. 5 and a world premiere commission by Georgian composer Gia Kancheli's protégé.",
  },
  {
    id: "folk",
    title: "Georgian Polyphony & Chamber Night",
    details:
      "An intimate evening exploring the intersection of ancient Georgian choral tradition and contemporary chamber music. Three ensembles perform side by side in a unique dialogue between old and new.",
  },
  {
    id: "closing",
    title: "Closing Gala — Beethoven & Beyond",
    details:
      "The festival culminates with a transcendent performance of Beethoven's Ninth Symphony, bringing together the full festival orchestra and a 200-strong choir drawn from conservatories across the Caucasus.",
  },
];

const relatedEvents = [
  {
    title: "Beethoven's Ninth Symphony",
    date: "07",
    month: "Apr",
    venue: "Tbilisi Concert Hall",
    category: "concert" as const,
    slug: "beethovens-ninth-symphony",
  },
  {
    title: "Caucasus Chamber Music Festival",
    date: "02",
    month: "May",
    venue: "Silk Road Art Space, Batumi",
    category: "festival" as const,
    slug: "caucasus-chamber-music-festival",
  },
  {
    title: "Khatia Buniatishvili: Solo Recital",
    date: "19",
    month: "Apr",
    venue: "State Conservatory, Tbilisi",
    category: "recital" as const,
    slug: "khatia-buniatishvili-solo-recital",
  },
];

export default function EventDetailPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <div className={styles.hero}>
          <div className={styles.heroBg} aria-hidden="true" />
          <div className={`container ${styles.heroContent}`}>
            <span className="tag tag--festival">Festival</span>
            <h1 className={styles.heroTitle}>Tbilisi International<br />Music Festival 2026</h1>
            <p className={styles.heroDate}>14 – 21 June 2026</p>
          </div>
        </div>

        {/* Body */}
        <section className={`section section--light ${styles.body}`}>
          <div className={`container ${styles.bodyInner}`}>
            {/* Left: description + programme */}
            <div className={styles.main}>
              <div className={styles.descBlock}>
                <h2 className={styles.sectionTitle}>About This Event</h2>
                <p className={styles.descText}>
                  The Tbilisi International Music Festival returns for its most ambitious edition
                  yet. Spanning seven evenings across multiple venues, the 2026 festival brings
                  together forty of the world&apos;s finest classical musicians under the umbrella
                  of one unifying theme: the dialogue between Georgian musical tradition and the
                  global classical canon.
                </p>
                <p className={styles.descText}>
                  Conceived and produced by Rami Forza, the festival has grown from a single
                  opening gala in 2014 to become the most prestigious classical music event in the
                  South Caucasus. Artists from 18 nations will share stages that have hosted
                  audiences of presidents, diplomats, and thousands of passionate music lovers.
                </p>
                <p className={styles.descText}>
                  Each evening offers a distinct programme — from solo piano recitals and chamber
                  music to full symphonic spectacles. The festival also features daytime masterclasses,
                  public lectures, and free open-air performances in Tbilisi&apos;s historic old town.
                </p>
              </div>

              <div className={styles.programme}>
                <h2 className={styles.sectionTitle}>Programme Highlights</h2>
                <div className={styles.accordion}>
                  {programItems.map((item) => (
                    <details key={item.id} className={styles.accordionItem}>
                      <summary className={styles.accordionSummary}>
                        <span>{item.title}</span>
                        <span className={styles.accordionIcon} aria-hidden="true">+</span>
                      </summary>
                      <div className={styles.accordionBody}>
                        <p>{item.details}</p>
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: sticky sidebar */}
            <aside className={styles.sidebar}>
              <div className={styles.sidebarCard}>
                <div className={styles.sidebarRow}>
                  <span className={styles.sidebarLabel}>Date</span>
                  <span className={styles.sidebarValue}>14–21 June 2026</span>
                </div>
                <div className={styles.sidebarRow}>
                  <span className={styles.sidebarLabel}>Venue</span>
                  <span className={styles.sidebarValue}>Multiple Venues, Tbilisi</span>
                </div>
                <div className={styles.sidebarRow}>
                  <span className={styles.sidebarLabel}>Tickets from</span>
                  <span className={styles.sidebarValue}>₾45 / €15</span>
                </div>
                <div className={styles.sidebarDivider} />
                <Link href="/tickets" className={`btn btn--primary ${styles.sidebarCta}`}>
                  Get Tickets
                </Link>
                <a href="#" className={`btn btn--ghost ${styles.calendarLink}`}>
                  + Add to Calendar
                </a>
                <div className={styles.sidebarDivider} />
                <div className={styles.shareBlock}>
                  <span className={styles.sidebarLabel}>Share</span>
                  <div className={styles.shareLinks}>
                    <a href="#" className={styles.shareLink}>Facebook</a>
                    <a href="#" className={styles.shareLink}>Twitter</a>
                    <a href="#" className={styles.shareLink}>Copy Link</a>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* Related events */}
        <section className={`section section--light ${styles.related}`}>
          <div className="container">
            <h2 className={styles.relatedTitle}>You May Also Enjoy</h2>
            <div className={styles.relatedGrid}>
              {relatedEvents.map((event) => (
                <EventCard key={event.slug} {...event} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
