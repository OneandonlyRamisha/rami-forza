import type { Metadata } from "next";
import { Calendar, Mic, Music, GraduationCap, Building, Plane } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Services — Rami Forza",
};

const services = [
  {
    Icon: Calendar,
    title: "Concert Production",
    description:
      "From intimate recitals to full-scale symphonic galas, we produce events of uncompromising quality. We handle all elements: programming, logistics, technical production, marketing, and front-of-house.",
  },
  {
    Icon: Mic,
    title: "Artist Management",
    description:
      "We represent a curated roster of Georgian and international classical musicians, managing their careers with strategy, integrity, and genuine artistic vision.",
  },
  {
    Icon: Music,
    title: "Festival & Series Direction",
    description:
      "Our team has designed and delivered multi-day festival programmes including the Tbilisi International Music Festival, drawing audiences from across the Caucasus and beyond.",
  },
  {
    Icon: GraduationCap,
    title: "Masterclasses & Education",
    description:
      "We connect leading artists with the next generation through structured masterclasses, open rehearsals, and school outreach programmes.",
  },
  {
    Icon: Building,
    title: "Venue Consulting",
    description:
      "Our acoustic, programming, and operational expertise is available to venues seeking to establish or enhance classical music programming.",
  },
  {
    Icon: Plane,
    title: "International Touring",
    description:
      "We manage the full scope of international tours for Georgian artists and ensembles, from visa logistics to venue booking, press strategy, and audience development.",
  },
];

const processSteps = [
  { number: "01", title: "Initial Consultation", description: "We meet with you to understand your vision, budget, and timeline." },
  { number: "02", title: "Programme Design", description: "Our artistic team proposes a bespoke programme suited to your context and audience." },
  { number: "03", title: "Artist Confirmation", description: "We secure the right artists, negotiating fees and riders with full transparency." },
  { number: "04", title: "Production Planning", description: "Detailed technical, marketing, and operational plans are developed and shared." },
  { number: "05", title: "Execution", description: "Our experienced team delivers a seamless event, attending to every detail." },
  { number: "06", title: "Evaluation", description: "Post-event, we share a full report and gather feedback to improve future collaborations." },
];

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Dark hero */}
        <div className={styles.hero}>
          <div className={styles.heroBg} aria-hidden="true" />
          <div className={`container ${styles.heroContent}`}>
            <p className="eyebrow">What We Do</p>
            <h1 className={styles.heroTitle}>Services &amp; Expertise</h1>
            <p className={styles.heroSubtitle}>
              From concert production to international touring, we are Georgia&apos;s
              full-service classical music agency.
            </p>
          </div>
        </div>

        {/* Service cards */}
        <section className={`section section--light ${styles.servicesSection}`}>
          <div className="container">
            <div className={styles.servicesGrid}>
              {services.map(({ Icon, title, description }) => (
                <div key={title} className={styles.serviceCard}>
                  <span className={styles.serviceIcon} aria-hidden="true">
                    <Icon size={30} strokeWidth={1.5} />
                  </span>
                  <h2 className={styles.serviceTitle}>{title}</h2>
                  <p className={styles.serviceDesc}>{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className={`section section--dark ${styles.processSection}`}>
          <div className="container">
            <p className="eyebrow">How We Work</p>
            <h2 className={styles.processHeading}>Our Process</h2>
            <div className={styles.processGrid}>
              {processSteps.map((step) => (
                <div key={step.number} className={styles.processStep}>
                  <span className={styles.processNumber}>{step.number}</span>
                  <h3 className={styles.processTitle}>{step.title}</h3>
                  <p className={styles.processDesc}>{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonial */}
        <section className={`section section--light ${styles.testimonialSection}`}>
          <div className="container">
            <blockquote className={styles.testimonial}>
              <p className={styles.testimonialText}>
                &ldquo;Rami Forza transformed our venue&apos;s concert season. Their attention
                to artistic detail and their relationships with world-class artists is unmatched
                in the region. Working with them feels like working with the best.&rdquo;
              </p>
              <cite className={styles.testimonialCite}>
                Nino Kvaratskhelia — Director, Tbilisi Concert Hall
              </cite>
            </blockquote>
          </div>
        </section>

        {/* Inquiry CTA */}
        <section className={`section section--dark ${styles.inquirySection}`}>
          <div className={`container ${styles.inquiryInner}`}>
            <div className={styles.inquiryText}>
              <p className="eyebrow">Work With Us</p>
              <h2 className={styles.inquiryTitle}>Ready to Create Something Extraordinary?</h2>
              <p className={styles.inquirySubtitle}>
                Tell us about your project and we&apos;ll be in touch within 48 hours.
              </p>
            </div>
            <form className={styles.inquiryForm} action="/contact" method="get">
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label htmlFor="inq-name" className={styles.formLabel}>Name</label>
                  <input id="inq-name" type="text" className={styles.formInput} placeholder="Your name" />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="inq-email" className={styles.formLabel}>Email</label>
                  <input id="inq-email" type="email" className={styles.formInput} placeholder="your@email.com" />
                </div>
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="inq-service" className={styles.formLabel}>Service of Interest</label>
                <select id="inq-service" className={styles.formInput}>
                  <option value="">Select a service...</option>
                  {services.map((s) => (
                    <option key={s.title} value={s.title}>{s.title}</option>
                  ))}
                </select>
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="inq-message" className={styles.formLabel}>Message</label>
                <textarea id="inq-message" className={`${styles.formInput} ${styles.formTextarea}`} placeholder="Tell us about your project..." rows={4} />
              </div>
              <button type="submit" className="btn btn--primary">
                Send Enquiry
              </button>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
