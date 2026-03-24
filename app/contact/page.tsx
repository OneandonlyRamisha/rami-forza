"use client";

import { useState } from "react";
import { Instagram, Facebook, Youtube } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import styles from "./page.module.css";

const faqs = [
  {
    id: "faq-1",
    question: "How do I purchase tickets for events?",
    answer:
      "Tickets can be purchased through our website via the Tickets page, or directly through our venue partner box offices. For group bookings of 10 or more, please contact us directly for special rates.",
  },
  {
    id: "faq-2",
    question: "How can an artist apply to join the Rami Forza roster?",
    answer:
      "We welcome submissions from classical musicians at all stages of their career. Please send a biography, recordings, and a letter of intent to artists@ramiforza.ge. We review submissions on a rolling basis.",
  },
  {
    id: "faq-3",
    question: "Do you offer group or corporate booking discounts?",
    answer:
      "Yes, we offer discounts for groups of 10 or more and customised corporate hospitality packages for select events. Please email corporate@ramiforza.ge for more information.",
  },
  {
    id: "faq-4",
    question: "Can Rami Forza produce events outside Georgia?",
    answer:
      "Yes. We have experience producing and co-producing events across Europe and the wider Caucasus region. We are always open to discussing international projects — please use the contact form to begin the conversation.",
  },
  {
    id: "faq-5",
    question: "How do I subscribe to your newsletter?",
    answer:
      "You can subscribe to our newsletter at the bottom of any page on this website, or by emailing newsletter@ramiforza.ge with your request.",
  },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <Navbar />
      <main>
        {/* Page header */}
        <div className={styles.pageHeader}>
          <div className={styles.pageHeaderBg} aria-hidden="true" />
          <div className={`container ${styles.pageHeaderContent}`}>
            <p className="eyebrow">Get in Touch</p>
            <h1 className={styles.pageTitle}>Contact Us</h1>
            <p className={styles.pageSubtitle}>
              Whether you&apos;re a music lover, artist, venue, or partner — we&apos;d love to hear from you.
            </p>
          </div>
        </div>

        {/* Contact section */}
        <section className={`section section--light ${styles.contactSection}`}>
          <div className={`container ${styles.contactInner}`}>
            {/* Left: Form */}
            <div className={styles.formCol}>
              <h2 className={styles.colTitle}>Send Us a Message</h2>
              {submitted ? (
                <div className={styles.successMsg}>
                  <p className={styles.successText}>
                    Thank you — we&apos;ll be in touch within 48 hours.
                  </p>
                </div>
              ) : (
                <form className={styles.form} onSubmit={handleSubmit}>
                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label htmlFor="contact-name" className={styles.formLabel}>Name</label>
                      <input id="contact-name" type="text" className={styles.formInput} placeholder="Your full name" required />
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="contact-email" className={styles.formLabel}>Email</label>
                      <input id="contact-email" type="email" className={styles.formInput} placeholder="your@email.com" required />
                    </div>
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="contact-subject" className={styles.formLabel}>Subject</label>
                    <select id="contact-subject" className={styles.formInput} required defaultValue="">
                      <option value="" disabled>Select a subject...</option>
                      <option value="tickets">Ticket Enquiry</option>
                      <option value="artists">Artist Submission</option>
                      <option value="production">Concert Production</option>
                      <option value="press">Press &amp; Media</option>
                      <option value="education">Education &amp; Outreach</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="contact-message" className={styles.formLabel}>Message</label>
                    <textarea
                      id="contact-message"
                      className={`${styles.formInput} ${styles.textarea}`}
                      placeholder="Tell us how we can help..."
                      rows={6}
                      required
                    />
                  </div>
                  <button type="submit" className="btn btn--primary">
                    Send Message
                  </button>
                </form>
              )}
            </div>

            {/* Right: Contact details */}
            <aside className={styles.detailsCol}>
              <h2 className={styles.colTitle}>Our Details</h2>

              <div className={styles.detailBlock}>
                <span className={styles.detailLabel}>Address</span>
                <address className={styles.detailValue}>
                  14 Rustaveli Avenue<br />
                  Tbilisi 0108, Georgia
                </address>
              </div>

              <div className={styles.detailBlock}>
                <span className={styles.detailLabel}>Email</span>
                <a href="mailto:info@ramiforza.ge" className={styles.detailLink}>
                  info@ramiforza.ge
                </a>
              </div>

              <div className={styles.detailBlock}>
                <span className={styles.detailLabel}>Phone</span>
                <a href="tel:+99532123456" className={styles.detailLink}>
                  +995 32 123 4567
                </a>
              </div>

              <div className={styles.detailBlock}>
                <span className={styles.detailLabel}>Office Hours</span>
                <p className={styles.detailText}>
                  Monday – Friday: 10:00 – 18:00<br />
                  Saturday: 10:00 – 14:00<br />
                  Sunday: Closed
                </p>
              </div>

              <div className={styles.socialBlock}>
                <span className={styles.detailLabel}>Follow Us</span>
                <div className={styles.socialLinks}>
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="Instagram">
                    <Instagram size={18} />
                  </a>
                  <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="Facebook">
                    <Facebook size={18} />
                  </a>
                  <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="YouTube">
                    <Youtube size={18} />
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* FAQ accordion */}
        <section className={`section section--light ${styles.faqSection}`}>
          <div className="container">
            <h2 className={styles.faqTitle}>Frequently Asked Questions</h2>
            <div className={styles.accordion}>
              {faqs.map((faq) => (
                <details key={faq.id} className={styles.accordionItem}>
                  <summary className={styles.accordionSummary}>
                    <span>{faq.question}</span>
                    <span className={styles.accordionIcon} aria-hidden="true">+</span>
                  </summary>
                  <div className={styles.accordionBody}>
                    <p>{faq.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
