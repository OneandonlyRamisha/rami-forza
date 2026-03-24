import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import NewsCard from "@/components/ui/NewsCard";
import styles from "./page.module.css";

export async function generateStaticParams() {
  return [{ slug: "tbilisi-symphony-mahler-6" }];
}

export const metadata: Metadata = {
  title: "Tbilisi Symphony's Mahler 6 Is a Revelation — Rami Forza",
};

const relatedArticles = [
  {
    category: "Artist News",
    title: "Khatia Buniatishvili Returns Home for Exclusive Recital",
    date: "February 22, 2026",
    excerpt: "Grammy-nominated pianist Khatia Buniatishvili will perform an exclusive solo recital in Tbilisi this April, her first Georgian performance in three years.",
    slug: "khatia-buniatishvili-tbilisi-recital",
  },
  {
    category: "Interview",
    title: "Lisa Batiashvili on Georgian Identity and the Violin",
    date: "January 30, 2026",
    excerpt: "In an exclusive conversation, Lisa Batiashvili reflects on her homeland, her upcoming Tbilisi performances, and what it means to carry a national musical identity.",
    slug: "lisa-batiashvili-interview",
  },
  {
    category: "Concert Review",
    title: "A Transcendent Brahms Double Concerto at the Conservatory",
    date: "January 10, 2026",
    excerpt: "Batiashvili and Hakhnazaryan were in sublime form — a meeting of two great Georgian musical minds, producing something rare and beautiful.",
    slug: "brahms-double-concerto-review",
  },
];

export default function NewsArticlePage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Article header */}
        <div className={styles.articleHeader}>
          <div className={styles.articleHeaderBg} aria-hidden="true" />
          <div className={`container ${styles.articleHeaderContent}`}>
            <div className={styles.articleMeta}>
              <span className="tag tag--concert">Concert Review</span>
              <time className={styles.articleDate}>March 8, 2026</time>
            </div>
            <h1 className={styles.articleTitle}>
              Tbilisi Symphony&apos;s Mahler 6 Is a Revelation
            </h1>
            <div className={styles.articleByline}>
              By <span className={styles.articleAuthor}>Irakli Tsilosani</span>
            </div>
          </div>
        </div>

        {/* Article body */}
        <article className={`section section--light ${styles.articleBody}`}>
          <div className={`container ${styles.articleInner}`}>
            <div className={styles.articleText}>
              <p className={styles.bodyParagraphLead}>
                There are performances that transcend the merely excellent — that move beyond the
                faithful delivery of a great score into something approaching revelation. Vakhtang
                Kakhidze&apos;s reading of Mahler&apos;s Sixth Symphony with the Tbilisi Symphony
                Orchestra on Saturday evening was one such event.
              </p>

              <p className={styles.bodyParagraph}>
                From the very first bars — the march theme arriving with an inexorable tread, the
                strings gripping the line as if their lives depended on it — it was clear that
                something extraordinary was under way. Kakhidze has conducted this symphony before,
                but never with this degree of personal investment. The Sixth is Mahler at his most
                uncompromising, a symphony that ends in catastrophe, and Kakhidze met it on its
                own terms.
              </p>

              <p className={styles.bodyParagraph}>
                The Tbilisi Symphony Orchestra, an ensemble that has undergone remarkable
                development under Kakhidze&apos;s tenure, played with an authority and depth of
                colour that would not have shamed the great European orchestras. The brass, so
                often the test of an orchestra&apos;s mettle in Mahler, were resplendent: gleaming,
                controlled, and terrifying when required. The strings, warm and pliant in the
                Andante — placed second, in Kakhidze&apos;s structural reading — achieved a
                tenderness that made the symphony&apos;s final hammer blow all the more devastating.
              </p>

              <p className={styles.bodyParagraph}>
                What Kakhidze understands, and what made this performance so distinguished, is
                that the Sixth&apos;s tragedy is not external but internal — it is the tragedy of a
                man who foresaw his own destruction and wrote it down. This reading breathed that
                interiority into every phrase. By the time the third hammer blow descended in the
                finale — Kakhidze retained all three, an interpretive choice he defended in a
                pre-concert talk — the audience sat in a silence that was its own form of ovation.
                Then, the applause: long, fervent, and deserved.
              </p>
            </div>
          </div>
        </article>

        {/* Related articles */}
        <section className={`section section--light ${styles.related}`}>
          <div className="container">
            <h2 className={styles.relatedTitle}>Related Articles</h2>
            <div className={styles.relatedGrid}>
              {relatedArticles.map((article) => (
                <NewsCard key={article.slug} {...article} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
