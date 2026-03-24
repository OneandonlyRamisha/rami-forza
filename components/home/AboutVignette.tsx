"use client";

import { motion } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";
import styles from "./AboutVignette.module.css";

const stats = [
  { number: "247", label: "Concerts Produced" },
  { number: "89", label: "Artists Represented" },
  { number: "14", label: "International Tours" },
  { number: "12", label: "Years of Excellence" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function AboutVignette() {
  return (
    <section className={`section section--light ${styles.section}`}>
      <div className={`container ${styles.inner}`}>
        {/* Left text */}
        <motion.div
          className={styles.textCol}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ staggerChildren: 0.1 }}
        >
          <motion.div variants={fadeUp} transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}>
            <SectionHeader
              eyebrow="Our Story"
              title="Where Georgian Heritage Meets Musical Excellence"
            />
          </motion.div>

          <motion.p
            className={styles.body}
            variants={fadeUp}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
          >
            Founded in the heart of Tbilisi, Rami Forza was born from a singular conviction: that
            Georgia&apos;s extraordinary musical culture — rooted in centuries of polyphonic
            tradition and shaped by its position at the crossroads of East and West — deserved a
            platform equal to its ambition. We curate experiences that honour the past while
            boldly embracing the contemporary.
          </motion.p>

          <motion.p
            className={styles.body}
            variants={fadeUp}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
          >
            Every concert, recital, and festival we produce is the result of deep collaboration
            with artists, venues, and communities across Georgia and beyond. We believe that
            great music is not merely heard — it is felt, remembered, and passed on. Our team
            brings together expertise in artist management, production, and cultural diplomacy
            to deliver events of uncompromising quality.
          </motion.p>

          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <a href="/about" className="btn btn--ghost">
              Learn Our Story
            </a>
          </motion.div>

          {/* Stats row */}
          <motion.div
            className={styles.stats}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            transition={{ staggerChildren: 0.08, delayChildren: 0.2 }}
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                className={styles.stat}
                variants={fadeUp}
                transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
              >
                <span className={styles.statNumber}>{stat.number}</span>
                <span className={styles.statLabel}>{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right image placeholder */}
        <motion.div
          className={styles.imageCol}
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1], delay: 0.15 }}
        >
          <div className={styles.imagePlaceholder} aria-hidden="true">
            <span className={styles.imagePlaceholderText}>Concert Hall</span>
          </div>
          <p className={styles.imageCaption}>
            <em>The Grand Hall, Tbilisi State Conservatory — our spiritual home</em>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
