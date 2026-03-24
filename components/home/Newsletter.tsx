"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import styles from "./Newsletter.module.css";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <section className={`section section--green ${styles.section}`}>
      <div className={`container ${styles.inner}`}>
        <motion.div
          className={styles.content}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ staggerChildren: 0.12 }}
        >
          <motion.h2
            className={styles.heading}
            variants={fadeUp}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
          >
            Stay in the Score
          </motion.h2>

          <motion.p
            className={styles.subtext}
            variants={fadeUp}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
          >
            Join our community of music lovers. Receive exclusive previews of upcoming events,
            early access to tickets, artist interviews, and stories from Georgia&apos;s
            classical music scene — delivered to your inbox.
          </motion.p>

          {submitted ? (
            <motion.p
              className={styles.success}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              Thank you — you&apos;re now part of the Rami Forza family.
            </motion.p>
          ) : (
            <motion.form
              className={styles.form}
              onSubmit={handleSubmit}
              variants={fadeUp}
              transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className={styles.input}
                required
                autoComplete="email"
              />
              <button type="submit" className="btn btn--primary">
                Subscribe
              </button>
            </motion.form>
          )}

          <motion.p
            className={styles.privacy}
            variants={fadeUp}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
          >
            Your privacy matters. We never share your data. Unsubscribe at any time.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
