"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import styles from "./Hero.module.css";

// Replace /public/images/hero-bg.jpg with a high-quality concert hall photograph.
const HERO_IMAGE = "/images/hero-bg.jpg";

/* ---- Animation variants ---- */
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

const ruleVariant = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1 },
};

export default function Hero() {
  const prefersReduced = useReducedMotion();
  const [imageError, setImageError] = useState(false);

  const transition = (delay = 0) =>
    prefersReduced
      ? { duration: 0 }
      : { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number], delay };

  return (
    <section className={styles.hero} aria-label="Hero">
      {/* ---- Background ---- */}
      <div className={styles.heroBg}>
        {!imageError && (
          <Image
            src={HERO_IMAGE}
            alt="Concert hall interior"
            fill
            priority
            className={styles.heroBgImage}
            sizes="100vw"
            onError={() => setImageError(true)}
          />
        )}
        <div className={styles.heroOverlay} aria-hidden="true" />
      </div>

      {/* ---- Right-side vertical metadata ---- */}
      <div className={styles.heroMeta} aria-hidden="true">
        <span>Est.</span>
        <span className={styles.heroMetaDot} />
        <span>2024</span>
      </div>

      {/* ---- Main content ---- */}
      <div className={styles.heroContent}>
        {/* Georgian tagline */}
        <motion.p
          className={`${styles.heroTaglineKa} ka`}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={transition(0.1)}
          lang="ka"
        >
          მუსიკის ხელოვნება
        </motion.p>

        {/* Agency headline */}
        <motion.h1
          className={styles.heroTitle}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={transition(0.25)}
        >
          The Art of{" "}
          <span className={styles.heroTitleAccent}>Classical</span>{" "}
          Music in Georgia
        </motion.h1>

        {/* Gold rule */}
        <motion.span
          className={styles.heroRule}
          variants={ruleVariant}
          initial="hidden"
          animate="visible"
          style={{ transformOrigin: "left" }}
          transition={transition(0.5)}
          aria-hidden="true"
        />

        {/* English tagline */}
        <motion.p
          className={styles.heroTaglineEn}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={transition(0.55)}
        >
          Curating Georgia&apos;s finest classical music
          experiences — from intimate recitals to grand festivals.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className={styles.heroCta}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={transition(0.7)}
        >
          <Link href="/events" className="btn btn--primary">
            Explore Upcoming Events
          </Link>
          <Link href="/about" className="btn btn--secondary">
            Our Story
          </Link>
        </motion.div>
      </div>

      {/* ---- Scroll indicator ---- */}
      <motion.div
        className={styles.scrollIndicator}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={transition(1.1)}
        aria-hidden="true"
      >
        <span className={styles.scrollLine} />
        <span>Scroll</span>
      </motion.div>
    </section>
  );
}
