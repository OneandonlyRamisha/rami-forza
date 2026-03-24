"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import SectionHeader from "@/components/ui/SectionHeader";
import ArtistCard from "@/components/artists/ArtistCard";
import styles from "./ArtistSpotlight.module.css";

const artists = [
  {
    name: "Khatia Buniatishvili",
    instrument: "Piano",
    nationality: "Georgian",
    slug: "khatia-buniatishvili",
  },
  {
    name: "Lisa Batiashvili",
    instrument: "Violin",
    nationality: "Georgian",
    slug: "lisa-batiashvili",
  },
  {
    name: "Narek Hakhnazaryan",
    instrument: "Cello",
    nationality: "Armenian",
    slug: "narek-hakhnazaryan",
  },
  {
    name: "Vakhtang Kakhidze",
    instrument: "Conductor",
    nationality: "Georgian",
    slug: "vakhtang-kakhidze",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function ArtistSpotlight() {
  return (
    <section className={`section section--dark ${styles.section}`}>
      <div className="container">
        <SectionHeader
          eyebrow="Featured Artists"
          title="The Voices of Georgia"
          subtitle="An extraordinary roster of musicians who define the sound of a generation."
        />

        <motion.div
          className={styles.grid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ staggerChildren: 0.1 }}
        >
          {artists.map((artist) => (
            <motion.div
              key={artist.slug}
              variants={fadeUp}
              transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <ArtistCard {...artist} />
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
          <Link href="/artists" className={`btn btn--secondary ${styles.allLink}`}>
            Meet All Artists
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
