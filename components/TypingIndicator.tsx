"use client";

import styles from "./TypingIndicator.module.css";

export default function TypingIndicator() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.avatar}>🌌</div>
      <div className={styles.bubble}>
        <div className={styles.dot} style={{ animationDelay: "0s" }} />
        <div className={styles.dot} style={{ animationDelay: "0.2s" }} />
        <div className={styles.dot} style={{ animationDelay: "0.4s" }} />
      </div>
      <span className={styles.label}>AstroMind is thinking...</span>
    </div>
  );
}
