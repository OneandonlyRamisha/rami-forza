import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import EventCard from "@/components/events/EventCard";
import styles from "./page.module.css";

export async function generateStaticParams() {
  return [{ slug: "khatia-buniatishvili" }];
}

export const metadata: Metadata = {
  title: "Khatia Buniatishvili — Rami Forza",
};

const upcomingEvents = [
  {
    title: "Khatia Buniatishvili: Solo Recital",
    date: "19",
    month: "Apr",
    venue: "State Conservatory, Tbilisi",
    category: "recital" as const,
    slug: "khatia-buniatishvili-solo-recital",
  },
  {
    title: "Tbilisi International Music Festival",
    date: "14",
    month: "Jun",
    venue: "Multiple Venues, Tbilisi",
    category: "festival" as const,
    slug: "tbilisi-international-music-festival-2026",
  },
];

export default function ArtistDetailPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Portrait hero */}
        <div className={styles.portrait}>
          <div className={styles.portraitBg} aria-hidden="true">
            <div className={styles.portraitInitial} aria-hidden="true">K</div>
          </div>
          <div className={styles.portraitOverlay} aria-hidden="true" />
          <div className={`container ${styles.portraitContent}`}>
            <p className={styles.portraitNationality}>Georgian · Piano</p>
            <h1 className={styles.portraitName}>Khatia Buniatishvili</h1>
          </div>
        </div>

        {/* Body */}
        <section className={`section section--light ${styles.body}`}>
          <div className={`container ${styles.bodyInner}`}>
            {/* Left: biography */}
            <div className={styles.biog}>
              <h2 className={styles.sectionTitle}>Biography</h2>
              <p className={styles.biogText}>
                Born in Batumi, Georgia, Khatia Buniatishvili is widely regarded as one of the most
                compelling pianists of her generation. Her playing combines rare technical command with
                an intensely personal communicative power that has captivated audiences from Carnegie
                Hall to the Philharmonie de Paris.
              </p>
              <p className={styles.biogText}>
                She began her studies at the Tbilisi Central Music School before continuing her
                training in Vienna under Oleg Maisenberg. Her debut recording for Sony Classical
                received critical acclaim across Europe, with Gramophone magazine describing her as
                &ldquo;a pianist of extraordinary gifts and rare interpretive courage.&rdquo;
              </p>
              <p className={styles.biogText}>
                Buniatishvili&apos;s repertoire spans the full keyboard canon — from Bach through
                Beethoven to Rachmaninoff and Ravel — and she brings to each work a sense of
                theatrical commitment that makes each performance a unique event. Her association
                with Rami Forza has brought her back to Georgian stages regularly since 2016.
              </p>

              {/* Press quotes */}
              <div className={styles.pressQuotes}>
                <h2 className={styles.sectionTitle}>Press</h2>
                <blockquote className={styles.quote}>
                  <p className={styles.quoteText}>
                    &ldquo;Buniatishvili plays with the fire of someone who has something
                    urgent to say — and we are lucky to be listening.&rdquo;
                  </p>
                  <cite className={styles.quoteCite}>— The Guardian</cite>
                </blockquote>
                <blockquote className={styles.quote}>
                  <p className={styles.quoteText}>
                    &ldquo;Dazzling, mercurial, profound. An artist of the highest order.&rdquo;
                  </p>
                  <cite className={styles.quoteCite}>— Le Monde</cite>
                </blockquote>
              </div>
            </div>

            {/* Right: key facts */}
            <aside className={styles.facts}>
              <div className={styles.factsCard}>
                <h3 className={styles.factsTitle}>Key Facts</h3>
                <div className={styles.factRow}>
                  <span className={styles.factLabel}>Instrument</span>
                  <span className={styles.factValue}>Piano</span>
                </div>
                <div className={styles.factRow}>
                  <span className={styles.factLabel}>Nationality</span>
                  <span className={styles.factValue}>Georgian</span>
                </div>
                <div className={styles.factRow}>
                  <span className={styles.factLabel}>Training</span>
                  <span className={styles.factValue}>Tbilisi Central Music School; Vienna Conservatory</span>
                </div>
                <div className={styles.factDivider} />
                <div className={styles.factRow}>
                  <span className={styles.factLabel}>Awards</span>
                  <ul className={styles.awardsList}>
                    <li>BBC Music Magazine Award</li>
                    <li>Echo Klassik — Young Artist</li>
                    <li>Gramophone Editors&apos; Choice</li>
                  </ul>
                </div>
                <div className={styles.factDivider} />
                <div className={styles.factRow}>
                  <span className={styles.factLabel}>Label</span>
                  <span className={styles.factValue}>Sony Classical</span>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* Upcoming events */}
        <section className={`section section--light ${styles.events}`}>
          <div className="container">
            <h2 className={styles.eventsTitle}>Upcoming Performances</h2>
            <div className={styles.eventsGrid}>
              {upcomingEvents.map((event) => (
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
