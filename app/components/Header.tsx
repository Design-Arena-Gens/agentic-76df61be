'use client';

import styles from './Header.module.css';

const metrics = [
  {
    label: 'Team Output',
    value: '12 videos/mo',
    trend: '+33%'
  },
  {
    label: 'Avg. CTR',
    value: '6.2%',
    trend: '+1.1%'
  },
  {
    label: 'Automation Savings',
    value: '42 hrs/wk',
    trend: '+9 hrs'
  }
];

export default function Header() {
  return (
    <header className={styles.header}>
      <div>
        <p className={styles.badge}>Automation Control Hub</p>
        <h1 className={styles.title}>Scale your YouTube channel like a production studio</h1>
        <p className={styles.subtitle}>
          Centralize idea generation, script automation, production workflows, and publishing tasks in a single
          command center tailored for YouTube automation teams.
        </p>
        <div className={styles.actions}>
          <button className={styles.primary}>Launch Next Sprint</button>
          <button className={styles.secondary}>Export SOPs</button>
        </div>
      </div>
      <div className={styles.metrics}>
        {metrics.map((metric) => (
          <div key={metric.label} className={styles.metricCard}>
            <p className={styles.metricLabel}>{metric.label}</p>
            <p className={styles.metricValue}>{metric.value}</p>
            <p className={styles.metricTrend}>{metric.trend} vs last sprint</p>
          </div>
        ))}
      </div>
    </header>
  );
}
