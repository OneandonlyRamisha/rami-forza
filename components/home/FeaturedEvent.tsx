"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import styles from "./FeaturedEvent.module.css";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function FeaturedEvent() {
  return (
    <section className={`section section--dark ${styles.section}`}>
      <div className={`container ${styles.inner}`}>
        {/* Left content */}
        <motion.div
          className={styles.content}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ staggerChildren: 0.12 }}
        >
          <motion.div variants={fadeUp} transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}>
            <span className="tag tag--festival">Festival</span>
          </motion.div>

          <motion.h2
            className={styles.title}
            variants={fadeUp}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
          >
            Tbilisi International<br />
            <em>Music Festival 2026</em>
          </motion.h2>

          <motion.div
            className={styles.dateRow}
            variants={fadeUp}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <span className={styles.dateNumber}>14–21</span>
            <div className={styles.dateMeta}>
              <span className={styles.dateMonth}>June</span>
              <span className={styles.dateYear}>2026</span>
            </div>
          </motion.div>

          <motion.p
            className={styles.venue}
            variants={fadeUp}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
          >
            Tbilisi Concert Hall &amp; State Conservatory
          </motion.p>

          <motion.p
            className={styles.description}
            variants={fadeUp}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
          >
            Seven evenings of extraordinary performances celebrating the confluence of Georgian
            musical heritage with the world&apos;s most celebrated orchestras and soloists. From
            polyphonic folk traditions to grand symphonic premieres, this festival marks a milestone
            in Georgia&apos;s cultural calendar.
          </motion.p>

          <motion.div
            className={styles.ctas}
            variants={fadeUp}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <Link href="/events/tbilisi-international-music-festival-2026" className="btn btn--ghost">
              Event Details
            </Link>
            <Link href="/tickets" className="btn btn--primary">
              Get Tickets
            </Link>
          </motion.div>
        </motion.div>

        {/* Right poster placeholder */}
        <motion.div
          className={styles.poster}
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1], delay: 0.2 }}
          aria-hidden="true"
        >
          <div className={styles.posterInner}>
            <span className={styles.posterLabel}>Event Poster</span>
            <span className={styles.posterYear}>2026</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
