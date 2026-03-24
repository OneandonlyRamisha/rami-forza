import Link from "next/link";
import styles from "./EventCard.module.css";

interface EventCardProps {
  title: string;
  date: string;
  month: string;
  venue: string;
  category: "concert" | "recital" | "festival" | "masterclass";
  slug: string;
}

export default function EventCard({ title, date, month, venue, category, slug }: EventCardProps) {
  const categoryLabels: Record<string, string> = {
    concert: "Concert",
    recital: "Recital",
    festival: "Festival",
    masterclass: "Masterclass",
  };

  return (
    <Link href={`/events/${slug}`} className={styles.card}>
      <div className={styles.top}>
        <div className={styles.imagePlaceholder} aria-hidden="true" />
        <span className={`tag tag--${category} ${styles.categoryTag}`}>
          {categoryLabels[category]}
        </span>
        <div className={styles.dateBlock}>
          <span className={styles.dateDay}>{date}</span>
          <span className={styles.dateMonth}>{month}</span>
        </div>
      </div>
      <div className={styles.body}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.venue}>{venue}</p>
        <span className={styles.link}>Details →</span>
      </div>
    </Link>
  );
}
