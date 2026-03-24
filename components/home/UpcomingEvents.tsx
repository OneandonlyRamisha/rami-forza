"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import SectionHeader from "@/components/ui/SectionHeader";
import EventCard from "@/components/events/EventCard";
import styles from "./UpcomingEvents.module.css";

const events = [
  {
    title: "Beethoven's Ninth Symphony",
    date: "07",
    month: "Apr",
    venue: "Tbilisi Concert Hall, Tbilisi",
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
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function UpcomingEvents() {
  return (
    <section className={`section section--light ${styles.section}`}>
      <div className="container">
        <SectionHeader
          eyebrow="Coming Soon"
          title="Upcoming Performances"
          subtitle="From intimate recitals to grand symphonic celebrations — discover what's on stage."
        />

        <motion.div
          className={styles.grid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ staggerChildren: 0.1 }}
        >
          {events.map((event) => (
            <motion.div
              key={event.slug}
              variants={fadeUp}
              transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <EventCard {...event} />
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
          <Link href="/events" className={`btn btn--ghost ${styles.viewAll}`}>
            View All Events →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
