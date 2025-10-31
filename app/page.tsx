"use client";

import dynamic from "next/dynamic";
import styles from "./page.module.css";

const TajMahalScene = dynamic(() => import("@/components/TajMahalScene"), {
  ssr: false
});

export default function Home() {
  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1 className={styles.title}>Taj Mahal 3D Experience</h1>
        <p className={styles.subtitle}>
          Explore an interactive tribute to the iconic mausoleum built by
          Emperor Shah Jahan.
        </p>
      </header>
      <section className={styles.canvasWrapper}>
        <TajMahalScene />
      </section>
      <footer className={styles.footer}>
        <p>
          Click and drag to orbit. Scroll to zoom. Built with React Three Fiber
          and lovingly crafted details inspired by the Taj Mahal&apos;s
          architecture.
        </p>
      </footer>
    </main>
  );
}
