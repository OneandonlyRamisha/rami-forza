"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import SectionHeader from "@/components/ui/SectionHeader";
import NewsCard from "@/components/ui/NewsCard";
import styles from "./NewsTeaser.module.css";

const news = [
  {
    category: "Concert Review",
    title: "Tbilisi Symphony's Mahler 6 Is a Revelation",
    date: "March 8, 2026",
    excerpt:
      "Under the baton of Vakhtang Kakhidze, the Tbilisi Symphony Orchestra delivered a Mahler Sixth that will be remembered for decades — raw, uncompromising, magnificent.",
    slug: "tbilisi-symphony-mahler-6",
  },
  {
    category: "Artist News",
    title: "Khatia Buniatishvili Returns Home for Exclusive Recital",
    date: "February 22, 2026",
    excerpt:
      "Grammy-nominated pianist Khatia Buniatishvili will perform an exclusive solo recital in Tbilisi this April, her first Georgian performance in three years.",
    slug: "khatia-buniatishvili-tbilisi-recital",
  },
  {
    category: "Festival Announcement",
    title: "Rami Forza Announces 2026 International Music Festival",
    date: "February 14, 2026",
    excerpt:
      "The most ambitious classical music festival in Georgia's history will feature 40 performances across seven days, bringing together artists from 18 nations.",
    slug: "rami-forza-2026-festival-announcement",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function NewsTeaser() {
  return (
    <section className={`section section--light ${styles.section}`}>
      <div className="container">
        <SectionHeader
          eyebrow="Latest"
          title="News &amp; Press"
          subtitle="Stay informed on the stories behind the music."
        />

        <motion.div
          className={styles.grid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ staggerChildren: 0.1 }}
        >
          {news.map((item) => (
            <motion.div
              key={item.slug}
              variants={fadeUp}
              transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <NewsCard {...item} />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className={styles.footer}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Link href="/news" className={`btn btn--ghost ${styles.allLink}`}>
            All News →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
