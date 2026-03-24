"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import EventCard from "@/components/events/EventCard";
import styles from "./page.module.css";

type Category = "all" | "concert" | "recital" | "festival" | "masterclass";

const allEvents = [
  {
    title: "Beethoven's Ninth Symphony",
    date: "07",
    month: "Apr",
    venue: "Tbilisi Concert Hall",
    category: "concert" as const,
    slug: "beethovens-ninth-symphony",
  },
  {
    title: "Khatia Buniatishvili: Solo Recital",
    date: "19",
    month: "Apr",
    venue: "State Conservatory, Tbilisi",
    category: "recital" as const,
    slug: "khatia-buniatishvili-solo-recital",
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
    title: "Masterclass with Lisa Batiashvili",
    date: "15",
    month: "May",
    venue: "State Conservatory, Tbilisi",
    category: "masterclass" as const,
    slug: "masterclass-lisa-batiashvili",
  },
  {
    title: "Tbilisi International Music Festival",
    date: "14",
    month: "Jun",
    venue: "Multiple Venues, Tbilisi",
    category: "festival" as const,
    slug: "tbilisi-international-music-festival-2026",
  },
  {
    title: "Shostakovich String Quartet Evening",
    date: "28",
    month: "Jun",
    venue: "Rustaveli Theatre, Tbilisi",
    category: "concert" as const,
    slug: "shostakovich-string-quartet-evening",
  },
];

const filters: { label: string; value: Category }[] = [
  { label: "All", value: "all" },
  { label: "Concert", value: "concert" },
  { label: "Recital", value: "recital" },
  { label: "Festival", value: "festival" },
  { label: "Masterclass", value: "masterclass" },
];

export default function EventsPage() {
  const [activeFilter, setActiveFilter] = useState<Category>("all");
  const [page, setPage] = useState(1);

  const filtered =
    activeFilter === "all"
      ? allEvents
      : allEvents.filter((e) => e.category === activeFilter);

  const perPage = 6;
  const totalPages = Math.ceil(filtered.length / perPage);
  const paged = filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <>
      <Navbar />
      <main>
        {/* Page header */}
        <div className={styles.pageHeader}>
          <div className={`container ${styles.pageHeaderContent}`}>
            <p className="eyebrow">All Events</p>
            <h1 className={styles.pageTitle}>Performances &amp; Events</h1>
            <p className={styles.pageSubtitle}>
              Discover the full breadth of our classical music programme — concerts,
              recitals, festivals, and masterclasses across Georgia.
            </p>
          </div>
        </div>

        {/* Filter bar */}
        <div className={styles.filterBar}>
          <div className={`container ${styles.filterInner}`}>
            {filters.map((f) => (
              <button
                key={f.value}
                className={`${styles.filterBtn} ${activeFilter === f.value ? styles.filterBtnActive : ""}`}
                onClick={() => {
                  setActiveFilter(f.value);
                  setPage(1);
                }}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Events grid */}
        <section className={`section section--light ${styles.gridSection}`}>
          <div className="container">
            {paged.length > 0 ? (
              <div className={styles.grid}>
                {paged.map((event) => (
                  <EventCard key={event.slug} {...event} />
                ))}
              </div>
            ) : (
              <p className={styles.empty}>No events found in this category.</p>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className={styles.pagination}>
                <button
                  className={styles.pageBtn}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                >
                  ← Previous
                </button>
                <span className={styles.pageIndicator}>
                  {page} / {totalPages}
                </span>
                <button
                  className={styles.pageBtn}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                >
                  Next →
                </button>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
