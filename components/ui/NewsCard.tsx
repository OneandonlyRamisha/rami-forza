import Link from "next/link";
import styles from "./NewsCard.module.css";

interface NewsCardProps {
  category: string;
  title: string;
  date: string;
  excerpt: string;
  slug: string;
}

export default function NewsCard({ category, title, date, excerpt, slug }: NewsCardProps) {
  return (
    <Link href={`/news/${slug}`} className={styles.card}>
      <div className={styles.imagePlaceholder} aria-hidden="true">
        <span className={styles.imagePlaceholderText}>Press &amp; News</span>
      </div>
      <div className={styles.body}>
        <div className={styles.meta}>
          <span className={`tag tag--concert ${styles.tag}`}>{category}</span>
          <time className={styles.date}>{date}</time>
        </div>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.excerpt}>{excerpt}</p>
        <span className={`btn btn--ghost ${styles.readMore}`}>Read More →</span>
      </div>
    </Link>
  );
}
