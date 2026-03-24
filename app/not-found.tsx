import Link from "next/link";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <p className={styles.number}>404</p>
        <p className={styles.line}>
          This performance has ended — or perhaps never began.
        </p>
        <div className={styles.links}>
          <Link href="/" className="btn btn--primary">
            Return Home
          </Link>
          <Link href="/events" className="btn btn--ghost">
            Browse Events
          </Link>
        </div>
      </div>
      <div className={styles.bg} aria-hidden="true" />
    </div>
  );
}
