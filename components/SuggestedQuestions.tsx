"use client";

import styles from "./SuggestedQuestions.module.css";

const QUESTIONS = [
  { icon: "🕳️", text: "What exactly is a black hole?" },
  { icon: "🪐", text: "Tell me about life on Mars missions" },
  { icon: "🌠", text: "What did James Webb telescope discover?" },
  { icon: "⭐", text: "How do stars die?" },
  { icon: "🚀", text: "What was the Apollo 11 mission?" },
  { icon: "👽", text: "Could there be life elsewhere in the universe?" },
];

interface SuggestedQuestionsProps {
  onSelect: (question: string) => void;
}

export default function SuggestedQuestions({ onSelect }: SuggestedQuestionsProps) {
  return (
    <div className={styles.grid}>
      {QUESTIONS.map((q, i) => (
        <button
          key={i}
          className={styles.chip}
          onClick={() => onSelect(q.text)}
          style={{ animationDelay: `${i * 0.07}s` }}
        >
          <span className={styles.icon}>{q.icon}</span>
          <span className={styles.text}>{q.text}</span>
        </button>
      ))}
    </div>
  );
}
