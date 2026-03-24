"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ArtistCard from "@/components/artists/ArtistCard";
import styles from "./page.module.css";

type InstrumentFilter = "all" | "piano" | "violin" | "cello" | "voice" | "conductor";

const allArtists = [
  { name: "Khatia Buniatishvili", instrument: "Piano", nationality: "Georgian", slug: "khatia-buniatishvili", filter: "piano" as const },
  { name: "Lisa Batiashvili", instrument: "Violin", nationality: "Georgian", slug: "lisa-batiashvili", filter: "violin" as const },
  { name: "Narek Hakhnazaryan", instrument: "Cello", nationality: "Armenian", slug: "narek-hakhnazaryan", filter: "cello" as const },
  { name: "Vakhtang Kakhidze", instrument: "Conductor", nationality: "Georgian", slug: "vakhtang-kakhidze", filter: "conductor" as const },
  { name: "Nino Jvania", instrument: "Soprano", nationality: "Georgian", slug: "nino-jvania", filter: "voice" as const },
  { name: "Giorgi Mikadze", instrument: "Piano", nationality: "Georgian", slug: "giorgi-mikadze", filter: "piano" as const },
  { name: "Ani Chakvetadze", instrument: "Violin", nationality: "Georgian", slug: "ani-chakvetadze", filter: "violin" as const },
  { name: "David Geringas", instrument: "Cello", nationality: "Lithuanian–Georgian", slug: "david-geringas", filter: "cello" as const },
];

const filters: { label: string; value: InstrumentFilter }[] = [
  { label: "All", value: "all" },
  { label: "Piano", value: "piano" },
  { label: "Violin", value: "violin" },
  { label: "Cello", value: "cello" },
  { label: "Voice", value: "voice" },
  { label: "Conductor", value: "conductor" },
];

export default function ArtistsPage() {
  const [activeFilter, setActiveFilter] = useState<InstrumentFilter>("all");

  const filtered =
    activeFilter === "all"
      ? allArtists
      : allArtists.filter((a) => a.filter === activeFilter);

  return (
    <>
      <Navbar />
      <main>
        {/* Page header */}
        <div className={styles.pageHeader}>
          <div className={`container ${styles.pageHeaderContent}`}>
            <p className="eyebrow">Roster</p>
            <h1 className={styles.pageTitle}>Our Artists</h1>
            <p className={styles.pageSubtitle}>
              World-class musicians who carry Georgian musical culture to global stages.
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
                onClick={() => setActiveFilter(f.value)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Artists grid */}
        <section className={`section section--light ${styles.gridSection}`}>
          <div className="container">
            {filtered.length > 0 ? (
              <div className={styles.grid}>
                {filtered.map((artist) => (
                  <ArtistCard
                    key={artist.slug}
                    name={artist.name}
                    instrument={artist.instrument}
                    nationality={artist.nationality}
                    slug={artist.slug}
                  />
                ))}
              </div>
            ) : (
              <p className={styles.empty}>No artists found.</p>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
