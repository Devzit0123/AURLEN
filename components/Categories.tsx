"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import styles from "./Categories.module.css";

const categories = [
  {
    name: "MENSWEAR",
    img: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=600&q=80",
    row: 1,
  },
  {
    name: "ACTIVE WEAR",
    img: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&q=80",
    row: 1,
  },
  {
    name: "FORMAL WEAR",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
    row: 1,
  },
  {
    name: "DENIM & BOTTOMS",
    img: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&q=80",
    row: 2,
  },
  {
    name: "PREMIUM COLLECTION",
    img: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=80",
    row: 2,
  },
];

export default function Categories() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (e) => e.isIntersecting && e.target.classList.add("visible"),
        ),
      { threshold: 0.1 },
    );
    ref.current
      .querySelectorAll("[data-reveal]")
      .forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const row1 = categories.filter((c) => c.row === 1);
  const row2 = categories.filter((c) => c.row === 2);

  return (
    <section className={styles.section} ref={ref}>
      {/* Heading */}
      <div className={styles.heading} data-reveal>
        <h2 className={styles.headingTitle}>Categories</h2>
        <div className={styles.divider} />
      </div>

      {/* Row 1 — 3 columns */}
      <div className={styles.row3Grid}>
        {row1.map((cat) => (
          <div
            key={cat.name}
            className={`${styles.categoryCard} ${styles.categoryCard3}`}
            data-reveal
          >
            <Image
              src={cat.img}
              alt={cat.name}
              width={400}
              height={500}
              className={styles.categoryImage}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLImageElement).style.transform =
                  "scale(1.05)";
                (e.currentTarget as HTMLImageElement).style.filter =
                  "saturate(1)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLImageElement).style.transform =
                  "scale(1)";
                (e.currentTarget as HTMLImageElement).style.filter =
                  "saturate(0.85)";
              }}
            />
            <div className={styles.categoryOverlay} />
            <div className={styles.categoryLabel}>
              <span className={styles.categoryLabelText}>{cat.name}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Row 2 — 2 columns */}
      <div className={styles.row2Grid}>
        {row2.map((cat) => (
          <div
            key={cat.name}
            className={`${styles.categoryCard} ${styles.categoryCard2}`}
            data-reveal
          >
            <Image
              src={cat.img}
              alt={cat.name}
              width={800}
              height={450}
              className={styles.categoryImage}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLImageElement).style.transform =
                  "scale(1.05)";
                (e.currentTarget as HTMLImageElement).style.filter =
                  "saturate(1)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLImageElement).style.transform =
                  "scale(1)";
                (e.currentTarget as HTMLImageElement).style.filter =
                  "saturate(0.85)";
              }}
            />
            <div className={styles.categoryOverlay} />
            <div className={styles.categoryLabel}>
              <span className={styles.categoryLabelText}>{cat.name}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
