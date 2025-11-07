'use client';

import styles from './WorkflowBoard.module.css';

type Stage = 'Backlog' | 'In Motion' | 'Editing' | 'Ready to Publish';

const workflows: Record<Stage, { id: string; title: string; owner: string; eta: string }[]> = {
  Backlog: [
    { id: 'wf1', title: 'Automation vs human editing case study', owner: 'Nora', eta: 'Next sprint' },
    { id: 'wf2', title: 'Studio tour: voiceover automation stack', owner: 'Ty', eta: '3 days' }
  ],
  'In Motion': [
    { id: 'wf3', title: 'Financial channel automation teardown', owner: 'Linh', eta: 'Today' }
  ],
  Editing: [
    { id: 'wf4', title: '24-hour shorts publishing machine', owner: 'Dev', eta: '2 days' },
    { id: 'wf5', title: 'Thumbnail assembly line tutorial', owner: 'Cam', eta: 'Tomorrow' }
  ],
  'Ready to Publish': [
    { id: 'wf6', title: 'Podcast to clip automation demo', owner: 'Jules', eta: 'Pending approval' }
  ]
};

export default function WorkflowBoard() {
  return (
    <section className={styles.card}>
      <header className={styles.header}>
        <div>
          <p className={styles.label}>Production pipeline</p>
          <h2 className={styles.title}>Automated Kanban overview</h2>
        </div>
        <button className={styles.syncButton}>Sync with ClickUp</button>
      </header>
      <div className={styles.columns}>
        {(Object.keys(workflows) as Stage[]).map((stage) => (
          <article key={stage} className={styles.column}>
            <h3 className={styles.columnTitle}>{stage}</h3>
            <ul className={styles.taskList}>
              {workflows[stage].map((item) => (
                <li key={item.id} className={styles.task}>
                  <p className={styles.taskTitle}>{item.title}</p>
                  <p className={styles.taskMeta}>
                    Lead • {item.owner} <span className={styles.dot} /> {item.eta}
                  </p>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
