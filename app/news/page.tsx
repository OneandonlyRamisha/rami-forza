"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import NewsCard from "@/components/ui/NewsCard";
import styles from "./page.module.css";

type NewsCategory = "all" | "review" | "announcement" | "interview" | "education";

const allNews = [
  {
    category: "Concert Review",
    filter: "review" as const,
    title: "Tbilisi Symphony's Mahler 6 Is a Revelation",
    date: "March 8, 2026",
    excerpt: "Under the baton of Vakhtang Kakhidze, the Tbilisi Symphony Orchestra delivered a Mahler Sixth that will be remembered for decades.",
    slug: "tbilisi-symphony-mahler-6",
  },
  {
    category: "Artist News",
    filter: "announcement" as const,
    title: "Khatia Buniatishvili Returns Home for Exclusive Recital",
    date: "February 22, 2026",
    excerpt: "Grammy-nominated pianist Khatia Buniatishvili will perform an exclusive solo recital in Tbilisi this April, her first Georgian performance in three years.",
    slug: "khatia-buniatishvili-tbilisi-recital",
  },
  {
    category: "Festival Announcement",
    filter: "announcement" as const,
    title: "Rami Forza Announces 2026 International Music Festival",
    date: "February 14, 2026",
    excerpt: "The most ambitious classical music festival in Georgia's history will feature 40 performances across seven days, bringing together artists from 18 nations.",
    slug: "rami-forza-2026-festival-announcement",
  },
  {
    category: "Interview",
    filter: "interview" as const,
    title: "Lisa Batiashvili on Georgian Identity and the Violin",
    date: "January 30, 2026",
    excerpt: "In an exclusive conversation, Lisa Batiashvili reflects on her homeland, her upcoming Tbilisi performances, and what it means to carry a national musical identity.",
    slug: "lisa-batiashvili-interview",
  },
  {
    category: "Education",
    filter: "education" as const,
    title: "New Schools Programme Brings Classical Music to 5,000 Students",
    date: "January 18, 2026",
    excerpt: "Rami Forza's expanded outreach programme will bring live classical performance experiences to primary and secondary schools across Georgia this spring.",
    slug: "schools-programme-2026",
  },
  {
    category: "Concert Review",
    filter: "review" as const,
    title: "A Transcendent Brahms Double Concerto at the Conservatory",
    date: "January 10, 2026",
    excerpt: "Batiashvili and Hakhnazaryan were in sublime form — a meeting of two great Georgian musical minds, producing something rare and beautiful.",
    slug: "brahms-double-concerto-review",
  },
];

const filters: { label: string; value: NewsCategory }[] = [
  { label: "All", value: "all" },
  { label: "Reviews", value: "review" },
  { label: "Announcements", value: "announcement" },
  { label: "Interviews", value: "interview" },
  { label: "Education", value: "education" },
];

const featured = allNews[0];

export default function NewsPage() {
  const [activeFilter, setActiveFilter] = useState<NewsCategory>("all");
  const [page, setPage] = useState(1);

  const filtered =
    activeFilter === "all"
      ? allNews
      : allNews.filter((n) => n.filter === activeFilter);

  const perPage = 6;
  const totalPages = Math.ceil(filtered.length / perPage);
  const paged = filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <>
      <Navbar />
      <main>
        {/* Featured article hero card */}
        <div className={styles.featuredHero}>
          <div className={styles.featuredHeroBg} aria-hidden="true" />
          <div className={`container ${styles.featuredHeroContent}`}>
            <div className={styles.featuredMeta}>
              <span className={`tag tag--concert`}>{featured.category}</span>
              <time className={styles.featuredDate}>{featured.date}</time>
            </div>
            <h1 className={styles.featuredTitle}>{featured.title}</h1>
            <p className={styles.featuredExcerpt}>{featured.excerpt}</p>
            <Link href={`/news/${featured.slug}`} className="btn btn--primary">
              Read Full Article
            </Link>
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

        {/* News grid */}
        <section className={`section section--light ${styles.gridSection}`}>
          <div className="container">
            {paged.length > 0 ? (
              <div className={styles.grid}>
                {paged.map((item) => (
                  <NewsCard
                    key={item.slug}
                    category={item.category}
                    title={item.title}
                    date={item.date}
                    excerpt={item.excerpt}
                    slug={item.slug}
                  />
                ))}
              </div>
            ) : (
              <p className={styles.empty}>No articles found.</p>
            )}

            {totalPages > 1 && (
              <div className={styles.pagination}>
                <button
                  className={styles.pageBtn}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                >
                  ← Previous
                </button>
                <span className={styles.pageIndicator}>{page} / {totalPages}</span>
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
