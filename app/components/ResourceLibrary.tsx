'use client';

import styles from './ResourceLibrary.module.css';

const resources = [
  {
    id: 'sop-templates',
    title: 'Automation SOP templates',
    description: 'Ready-to-deploy SOP packs for ideation, scripting, editing, and publishing.',
    type: 'Playbooks',
    size: '18 documents'
  },
  {
    id: 'macro-pack',
    title: 'Editor macro pack',
    description: 'Power automate Premiere + After Effects with shortcut libraries and QC checks.',
    type: 'Assets',
    size: '6GB download'
  },
  {
    id: 'analytics-dashboard',
    title: 'Retention analytics dashboard',
    description: 'Prebuilt Looker Studio dashboard with alerts for hook drop-offs and CTR swings.',
    type: 'Dashboards',
    size: 'Connects via API'
  }
];

export default function ResourceLibrary() {
  return (
    <section className={styles.card}>
      <header className={styles.header}>
        <div>
          <p className={styles.label}>Resource vault</p>
          <h2 className={styles.title}>Download automation assets</h2>
        </div>
        <button className={styles.uploadButton}>Upload new asset</button>
      </header>
      <ul className={styles.list}>
        {resources.map((resource) => (
          <li key={resource.id} className={styles.resource}>
            <div className={styles.meta}>
              <span className={styles.badge}>{resource.type}</span>
              <h3 className={styles.resourceTitle}>{resource.title}</h3>
              <p className={styles.description}>{resource.description}</p>
            </div>
            <div className={styles.actions}>
              <span className={styles.size}>{resource.size}</span>
              <button className={styles.downloadButton}>Download</button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
