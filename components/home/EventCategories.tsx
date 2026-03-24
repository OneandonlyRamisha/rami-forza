"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import SectionHeader from "@/components/ui/SectionHeader";
import styles from "./EventCategories.module.css";

const categories = [
  {
    name: "Concerts",
    slug: "concert",
    description: "Full orchestral symphonic performances by Georgia's finest ensembles.",
    tint: "rgba(139, 38, 53, 0.18)",
  },
  {
    name: "Recitals",
    slug: "recital",
    description: "Intimate solo and chamber performances that reveal the full depth of artistry.",
    tint: "rgba(201, 168, 76, 0.12)",
  },
  {
    name: "Festivals",
    slug: "festival",
    description: "Multi-day celebrations of music spanning genres, eras, and cultures.",
    tint: "rgba(45, 74, 62, 0.2)",
  },
  {
    name: "Masterclasses",
    slug: "masterclass",
    description: "Learn from world-class musicians in exclusive educational sessions.",
    tint: "rgba(122, 111, 101, 0.18)",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function EventCategories() {
  return (
    <section className={`section section--light ${styles.section}`}>
      <div className="container">
        <SectionHeader
          eyebrow="Browse By"
          title="Explore Our Events"
          subtitle="Four distinct formats, one unified passion for musical excellence."
        />

        <motion.div
          className={styles.grid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ staggerChildren: 0.1 }}
        >
          {categories.map((cat) => (
            <motion.div
              key={cat.slug}
              variants={fadeUp}
              transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <Link href={`/events?category=${cat.slug}`} className={styles.panel}>
                <div
                  className={styles.panelTint}
                  style={{ backgroundColor: cat.tint }}
                  aria-hidden="true"
                />
                <div className={styles.panelContent}>
                  <h3 className={styles.panelTitle}>{cat.name}</h3>
                  <p className={styles.panelDesc}>{cat.description}</p>
                  <span className={`tag tag--${cat.slug}`}>{cat.name}</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
