'use client';

import styles from './AutomationPlaybooks.module.css';

const playbooks = [
  {
    id: 'faceless',
    name: 'Faceless Channel Launch',
    duration: '14-day sprint',
    results: 'From zero to monetized with three automated formats',
    steps: [
      'Clone ClickUp automation workspace template',
      'Import Airtable idea pipeline + scoring formula',
      'Deploy Descript → Premiere proxy workflow',
      'Schedule shorts repurposing trigger via Zapier'
    ]
  },
  {
    id: 'revamp',
    name: 'Retention Revamp Ops',
    duration: '7-day operation',
    results: 'Lifted average watch time from 38% to 56%',
    steps: [
      'Run hook breakdown audit across last 40 uploads',
      'Regenerate scripts using modular intro stack',
      'Insert pattern interrupt automation macros',
      'Sync Notion beat sheet with Adobe markers'
    ]
  },
  {
    id: 'scale',
    name: 'Team Scaling Blueprint',
    duration: '21-day roadmap',
    results: 'Onboarded 4 editors + 2 thumbnail artists',
    steps: [
      'Publish hiring pipeline with automated vetting forms',
      'Systemize footage handoff with Frame.io + Drive',
      'Automate QA checklist and revision routing',
      'Launch weekly async retrospectives via Loom summary'
    ]
  }
];

export default function AutomationPlaybooks() {
  return (
    <section className={styles.card}>
      <header className={styles.header}>
        <div>
          <p className={styles.label}>Automation playbooks</p>
          <h2 className={styles.title}>Deploy battle-tested systems</h2>
        </div>
        <button className={styles.exportButton}>Download all SOPs</button>
      </header>
      <div className={styles.table}>
        {playbooks.map((playbook) => (
          <article key={playbook.id} className={styles.row}>
            <div className={styles.rowHeader}>
              <div>
                <h3 className={styles.playbookTitle}>{playbook.name}</h3>
                <p className={styles.playbookMeta}>{playbook.duration}</p>
              </div>
              <span className={styles.badge}>{playbook.results}</span>
            </div>
            <ol className={styles.steps}>
              {playbook.steps.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ol>
          </article>
        ))}
      </div>
    </section>
  );
}
