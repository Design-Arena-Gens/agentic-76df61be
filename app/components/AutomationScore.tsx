'use client';

import { useMemo } from 'react';
import styles from './AutomationScore.module.css';

const tasks = [
  { id: 'scripts', title: 'AI script templates', weight: 0.25, status: 'automated' },
  { id: 'thumbnail', title: 'Thumbnail production', weight: 0.1, status: 'partial' },
  { id: 'distribution', title: 'Cross-platform distribution', weight: 0.18, status: 'automated' },
  { id: 'editing', title: 'Editing workflow', weight: 0.22, status: 'manual' },
  { id: 'analytics', title: 'Performance analytics', weight: 0.15, status: 'automated' },
  { id: 'hiring', title: 'Talent onboarding', weight: 0.1, status: 'manual' }
] as const;

type Task = (typeof tasks)[number];

const STATUS_MULTIPLIER: Record<Task['status'], number> = {
  automated: 1,
  partial: 0.55,
  manual: 0.2
};

export default function AutomationScore() {
  const { percentage, focus } = useMemo(() => {
    const total = tasks.reduce((sum, item) => sum + item.weight * STATUS_MULTIPLIER[item.status], 0);
    const nextFocus = [...tasks]
      .filter((task) => task.status !== 'automated')
      .sort((a, b) => b.weight - a.weight)[0];

    return {
      percentage: Math.round(total * 100),
      focus: nextFocus
    };
  }, []);

  return (
    <section className={styles.card}>
      <header className={styles.header}>
        <div>
          <p className={styles.label}>Automation score</p>
          <h2 className={styles.title}>{percentage}% systemized</h2>
        </div>
        <span className={styles.pill}>Updated 12m ago</span>
      </header>
      <div className={styles.progressShell}>
        <div className={styles.progressTrack}>
          <div className={styles.progressFill} style={{ width: `${percentage}%` }} />
        </div>
        <p className={styles.caption}>Score is weighted by impact of each workflow.</p>
      </div>
      <div className={styles.sections}>
        <div className={styles.section}>
          <p className={styles.sectionLabel}>High leverage wins</p>
          <ul className={styles.list}>
            {tasks
              .filter((task) => task.status === 'automated')
              .map((task) => (
                <li key={task.id} className={styles.listItem}>
                  <span className={`${styles.dot} ${styles.dotSuccess}`} />
                  {task.title}
                </li>
              ))}
          </ul>
        </div>
        <div className={styles.section}>
          <p className={styles.sectionLabel}>Next optimization</p>
          <div className={styles.focusCard}>
            <p className={styles.focusTitle}>{focus.title}</p>
            <p className={styles.focusMeta}>Weight {Math.round(focus.weight * 100)}%</p>
            <button className={styles.focusButton}>Generate automation sprint</button>
          </div>
        </div>
      </div>
    </section>
  );
}
