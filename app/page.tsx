'use client';

import AutomationScore from './components/AutomationScore';
import ContentCalendar from './components/ContentCalendar';
import Header from './components/Header';
import IdeasGenerator from './components/IdeasGenerator';
import ResourceLibrary from './components/ResourceLibrary';
import WorkflowBoard from './components/WorkflowBoard';
import styles from './page.module.css';
import AutomationPlaybooks from './components/AutomationPlaybooks';

export default function Home() {
  return (
    <main className={styles.container}>
      <Header />
      <section className={styles.grid}>
        <div className={styles.columnWide}>
          <AutomationScore />
          <IdeasGenerator />
          <AutomationPlaybooks />
        </div>
        <div className={styles.columnNarrow}>
          <WorkflowBoard />
          <ContentCalendar />
          <ResourceLibrary />
        </div>
      </section>
    </main>
  );
}
