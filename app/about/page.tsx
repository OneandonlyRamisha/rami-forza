import type { Metadata } from "next";
import { Star, Globe, Users, Compass } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "About — Rami Forza",
};

const timeline = [
  {
    year: "2012",
    title: "Foundation",
    description:
      "Rami Forza was established by a group of Georgian musicians and cultural entrepreneurs with a vision to elevate classical music in the South Caucasus.",
  },
  {
    year: "2014",
    title: "First International Festival",
    description:
      "The inaugural Tbilisi International Music Festival attracted artists from 8 countries and sold out all five evenings of performance.",
  },
  {
    year: "2017",
    title: "Artist Management Division",
    description:
      "Launch of our formal artist management arm, representing 12 Georgian musicians internationally for the first time.",
  },
  {
    year: "2020",
    title: "Digital Innovation",
    description:
      "During the pandemic, we pioneered high-quality livestreamed concerts reaching over 200,000 viewers globally, demonstrating Georgian music's universal appeal.",
  },
  {
    year: "2024",
    title: "New Concert Hall Partnership",
    description:
      "A landmark partnership with Tbilisi's new Concert Hall positions Rami Forza as the primary programming partner for Georgia's most prestigious venue.",
  },
];

const teamMembers = [
  { name: "Nino Kvaratskhelia", role: "Artistic Director", bio: "Former soloist, now Georgia's leading concert programmer with 20 years' experience." },
  { name: "Giorgi Asatiani", role: "Executive Director", bio: "Cultural entrepreneur and music advocate, founding partner of Rami Forza." },
  { name: "Marina Elizbarashvili", role: "Artist Relations", bio: "Specialist in international touring and artist development across the Caucasus region." },
  { name: "Tamar Dolidze", role: "Production Director", bio: "Award-winning event producer responsible for all technical and logistical excellence." },
  { name: "Levan Beridze", role: "Marketing & Communications", bio: "Digital strategist who has built Rami Forza's audience from hundreds to hundreds of thousands." },
  { name: "Ana Sichinava", role: "Education & Outreach", bio: "Former conservatory professor who leads our schools programme and masterclass series." },
];

const values = [
  {
    Icon: Star,
    title: "Artistic Excellence",
    description:
      "We set the bar at the world's highest standard. Every event must be worthy of the music it presents and the audience it welcomes.",
  },
  {
    Icon: Globe,
    title: "Cultural Bridge",
    description:
      "Georgia sits at the crossroads of civilisations. We use music to build bridges between our ancient culture and the world.",
  },
  {
    Icon: Users,
    title: "Community",
    description:
      "Music belongs to everyone. We champion access, education, and the belief that classical music is a living, breathing community art.",
  },
  {
    Icon: Compass,
    title: "Integrity",
    description:
      "Our word is our bond. We honour our commitments to artists, audiences, and partners with transparency and respect.",
  },
];

const partners = [
  "Georgian National Museum",
  "Tbilisi City Council",
  "European Cultural Foundation",
  "Sony Classical",
  "Deutsche Grammophon",
  "Caucasus Development Bank",
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero bar */}
        <div className={styles.hero}>
          <div className={styles.heroBg} aria-hidden="true" />
          <div className={`container ${styles.heroContent}`}>
            <p className="eyebrow">About Us</p>
            <h1 className={styles.heroTitle}>
              Bringing the world&apos;s music to Georgia
              <span className={styles.heroAccent}> — </span>
              and Georgia&apos;s music to the world.
            </h1>
          </div>
        </div>

        {/* Mission */}
        <section className={`section section--light ${styles.mission}`}>
          <div className={`container ${styles.missionInner}`}>
            <div className={styles.missionText}>
              <p className="eyebrow">Our Mission</p>
              <h2 className={styles.missionTitle}>
                Championing Georgian Music, Inspiring Global Audiences
              </h2>
              <p className={styles.missionBody}>
                Rami Forza exists to position Georgia as a world-class destination for classical music.
                We produce concerts and festivals of international stature, represent extraordinary
                Georgian artists on the global stage, and nurture the next generation of musical talent
                through education and outreach programmes.
              </p>
            </div>
            <div className={styles.missionSide}>
              <p className={styles.missionBody}>
                In a country whose musical heritage stretches back millennia — from ancient Georgian
                polyphony, one of the world&apos;s oldest vocal traditions, to the modernist legacy
                of composers like Gia Kancheli — we see our work as a continuation of that thread.
                We are custodians of something precious and advocates for its future.
              </p>
              <p className={styles.missionBody}>
                Each year we produce over forty events, work with more than eighty artists, and
                reach audiences of over 60,000 people across Georgia and internationally. Our work
                is guided by an uncompromising commitment to quality, curiosity, and community.
              </p>
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className={`section section--dark ${styles.timelineSection}`}>
          <div className="container">
            <p className="eyebrow">Our History</p>
            <h2 className={styles.timelineHeading}>A Decade of Excellence</h2>
            <div className={styles.timeline}>
              {timeline.map((item, i) => (
                <div
                  key={item.year}
                  className={`${styles.timelineItem} ${i % 2 === 0 ? styles.timelineLeft : styles.timelineRight}`}
                >
                  <div className={styles.timelineContent}>
                    <span className={styles.timelineYear}>{item.year}</span>
                    <h3 className={styles.timelineTitle}>{item.title}</h3>
                    <p className={styles.timelineDesc}>{item.description}</p>
                  </div>
                  <div className={styles.timelineDot} aria-hidden="true" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className={`section section--light ${styles.teamSection}`}>
          <div className="container">
            <p className="eyebrow">The Team</p>
            <h2 className={styles.teamHeading}>The People Behind the Music</h2>
            <div className={styles.teamGrid}>
              {teamMembers.map((member) => (
                <div key={member.name} className={styles.teamCard}>
                  <div className={styles.teamAvatar} aria-hidden="true">
                    <span className={styles.teamInitial}>{member.name.charAt(0)}</span>
                  </div>
                  <h3 className={styles.teamName}>{member.name}</h3>
                  <p className={styles.teamRole}>{member.role}</p>
                  <p className={styles.teamBio}>{member.bio}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Values */}
        <section className={`section section--light ${styles.valuesSection}`}>
          <div className="container">
            <p className="eyebrow">What We Stand For</p>
            <h2 className={styles.valuesHeading}>Our Values</h2>
            <div className={styles.valuesGrid}>
              {values.map(({ Icon, title, description }) => (
                <div key={title} className={styles.valueCard}>
                  <span className={styles.valueIcon} aria-hidden="true">
                    <Icon size={28} strokeWidth={1.5} />
                  </span>
                  <h3 className={styles.valueTitle}>{title}</h3>
                  <p className={styles.valueDesc}>{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Partners */}
        <section className={`section section--dark ${styles.partnersSection}`}>
          <div className="container">
            <p className="eyebrow">Our Partners</p>
            <h2 className={styles.partnersHeading}>Supported By</h2>
            <div className={styles.partnersGrid}>
              {partners.map((partner) => (
                <div key={partner} className={styles.partnerBox}>
                  <span className={styles.partnerName}>{partner}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
