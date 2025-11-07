'use client';

import styles from './ContentCalendar.module.css';

type CalendarItem = {
  id: string;
  date: string;
  slot: string;
  title: string;
  format: 'Long-form' | 'Shorts' | 'Live';
  collaborators: string[];
};

const calendar: CalendarItem[] = [
  {
    id: 'cal1',
    date: 'Mon 10',
    slot: '08:00',
    title: 'Automation sprint live',
    format: 'Live',
    collaborators: ['Producer', 'Chat mod']
  },
  {
    id: 'cal2',
    date: 'Tue 11',
    slot: '06:00',
    title: 'AI script engine tutorial',
    format: 'Long-form',
    collaborators: ['Writer', 'Editor']
  },
  {
    id: 'cal3',
    date: 'Wed 12',
    slot: '12:00',
    title: 'Shorts multiplier drops',
    format: 'Shorts',
    collaborators: ['Clips editor']
  },
  {
    id: 'cal4',
    date: 'Fri 14',
    slot: '07:00',
    title: 'Automation ROI breakdown',
    format: 'Long-form',
    collaborators: ['Analyst']
  }
];

export default function ContentCalendar() {
  return (
    <section className={styles.card}>
      <header className={styles.header}>
        <div>
          <p className={styles.label}>Publishing cadence</p>
          <h2 className={styles.title}>Upcoming releases</h2>
        </div>
        <button className={styles.syncButton}>Push to YouTube Studio</button>
      </header>
      <ul className={styles.list}>
        {calendar.map((item) => (
          <li key={item.id} className={styles.row}>
            <div className={styles.dateColumn}>
              <span className={styles.date}>{item.date}</span>
              <span className={styles.time}>{item.slot}</span>
            </div>
            <div className={styles.detailColumn}>
              <span className={styles.tag}>{item.format}</span>
              <h3 className={styles.rowTitle}>{item.title}</h3>
              <p className={styles.collaborators}>Automation crew: {item.collaborators.join(', ')}</p>
            </div>
            <button className={styles.actionButton}>Auto-distribute</button>
          </li>
        ))}
      </ul>
    </section>
  );
}
