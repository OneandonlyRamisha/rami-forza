import Link from "next/link";
import styles from "./ArtistCard.module.css";

interface ArtistCardProps {
  name: string;
  instrument: string;
  nationality: string;
  slug: string;
}

export default function ArtistCard({ name, instrument, nationality, slug }: ArtistCardProps) {
  return (
    <Link href={`/artists/${slug}`} className={styles.card}>
      <div className={styles.imagePlaceholder} aria-hidden="true">
        <span className={styles.placeholderInitial}>{name.charAt(0)}</span>
      </div>
      <div className={styles.overlay}>
        <span className={styles.nationality}>{nationality}</span>
        <h3 className={styles.name}>{name}</h3>
        <span className={styles.instrument}>{instrument}</span>
      </div>
    </Link>
  );
}
