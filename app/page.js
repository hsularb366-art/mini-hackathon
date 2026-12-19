import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <section className={styles.card}>
        <p className={styles.label}>SUPROUT ミニハッカソン</p>
        <h1 className={styles.title}>はじめてのWeb公開</h1>
        <p className={styles.description}>
          Next.jsで作った、午前の実習ページです。
        </p>
      </section>
    </main>
  );
}
