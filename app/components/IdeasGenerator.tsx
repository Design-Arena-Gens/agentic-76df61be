'use client';

import { useMemo, useState } from 'react';
import styles from './IdeasGenerator.module.css';

export type Idea = {
  id: string;
  title: string;
  hook: string;
  format: 'long-form' | 'shorts' | 'live';
  kpi: 'views' | 'subs' | 'revenue';
  outline: string[];
};

const defaultIdeas: Idea[] = [
  {
    id: 'outsource-editors',
    title: 'Hiring Editors from Scratch (No Experience Required)',
    hook: 'How I delegated 90% of editing workload in 10 days',
    format: 'long-form',
    kpi: 'subs',
    outline: [
      'Pattern interrupt: before/after time-lapse of editing schedule',
      'Break down hiring pipeline and test project structure',
      'Show automation for briefs, naming conventions, review system',
      'Results dashboard and retention graph'
    ]
  },
  {
    id: 'faceless-ideas',
    title: '10 Faceless YouTube Niches Printing Cash in 2024',
    hook: 'Steal these faceless video formats before they saturate',
    format: 'shorts',
    kpi: 'views',
    outline: [
      'Start with the revenue numbers for each niche',
      'Quick clips showcasing examples + motion design',
      'CTA to full automation SOP download'
    ]
  }
];

const formatLabels: Record<Idea['format'], string> = {
  'long-form': 'Long-form',
  shorts: 'Shorts',
  live: 'Live stream'
};

const kpiLabels: Record<Idea['kpi'], string> = {
  views: 'Views',
  subs: 'Subscribers',
  revenue: 'Revenue'
};

function synthesizeIdeas(target: string, retention: string): Idea[] {
  const timestamp = Date.now().toString(36);
  const base = target.toLowerCase().trim() || 'youtube automation';
  const focus = retention.trim() || 'retention';

  const blueprints = [
    {
      slug: 'story-blocks',
      template: `Turn ${base} case studies into viral retention machines`,
      hook: `We turned a boring ${base} tutorial into a binge-worthy docuseries`,
      format: 'long-form' as const,
      kpi: 'views' as const,
      outline: [
        'Start with a cold open featuring the highest retention spike',
        `Lay out the ${focus} framework using pattern interrupts`,
        'Show automation clips + explain templates',
        'Invite to download timeline markers pack'
      ]
    },
    {
      slug: 'automation-stack',
      template: `${base} automation tech stack tour`,
      hook: `The exact automation stack scheduling 30 ${base} videos a month`,
      format: 'long-form' as const,
      kpi: 'revenue' as const,
      outline: [
        'Open with cost/time savings dashboard',
        'Walk through each automation layer (ideation, scripting, production)',
        `Deep dive on ${focus} system and data triggers`,
        'CTA to downloadable ClickUp board'
      ]
    },
    {
      slug: 'shorts-experiments',
      template: `7 ${base} hooks battle-tested for 100% watch-through`,
      hook: `We split-tested ${focus} hooks and this format crushed`,
      format: 'shorts' as const,
      kpi: 'subs' as const,
      outline: [
        'Rapid hook montage',
        'Explain test matrix and automation conditions',
        'Reveal winner with metrics overlay'
      ]
    },
    {
      slug: 'live-sprint',
      template: `Live build: full ${base} automation sprint`,
      hook: `Watch us automate ${base} workflow in 75 minutes`,
      format: 'live' as const,
      kpi: 'subs' as const,
      outline: [
        'Kickoff with Kanban board overview',
        'Audience polls decide focus features',
        `Go behind the scenes with ${focus} dashboards`,
        'Live Q&A with automation engineer'
      ]
    }
  ];

  return blueprints.map((item, index) => ({
    id: `${item.slug}-${timestamp}-${index}`,
    title: item.template,
    hook: item.hook,
    format: item.format,
    kpi: item.kpi,
    outline: item.outline
  }));
}

export default function IdeasGenerator() {
  const [niche, setNiche] = useState('AI productivity channels');
  const [retention, setRetention] = useState('Hook optimization');
  const [ideas, setIdeas] = useState<Idea[]>(defaultIdeas);
  const [selected, setSelected] = useState<Idea | null>(defaultIdeas[0]);

  const distribution = useMemo(() => {
    return ideas.reduce<Record<Idea['format'], number>>(
      (result, idea) => ({
        ...result,
        [idea.format]: result[idea.format] + 1
      }),
      { 'long-form': 0, shorts: 0, live: 0 }
    );
  }, [ideas]);

  const handleGenerate = () => {
    const generated = synthesizeIdeas(niche, retention);
    setIdeas((prev) => [...generated, ...prev]);
    setSelected(generated[0]);
  };

  const handleManualAdd = () => {
    const id = `manual-${Date.now().toString(36)}`;
    const newIdea: Idea = {
      id,
      title: `${niche} rapid execution blueprint`,
      hook: `Automate ${niche.toLowerCase()} production in 7 days`,
      format: 'long-form',
      kpi: 'revenue',
      outline: [
        'Show workflow map',
        'Highlight automation levers',
        'Explain quality control loops'
      ]
    };
    setIdeas((prev) => [newIdea, ...prev]);
    setSelected(newIdea);
  };

  return (
    <section className={styles.card}>
      <header className={styles.header}>
        <div>
          <p className={styles.label}>Idea lab</p>
          <h2 className={styles.title}>Generate retention-first video concepts</h2>
        </div>
        <div className={styles.distribution}>
          {Object.entries(distribution).map(([format, count]) => (
            <span key={format} className={styles.distributionItem}>
              {count}× {formatLabels[format as Idea['format']]}
            </span>
          ))}
        </div>
      </header>

      <div className={styles.controls}>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>Target niche</span>
          <input
            value={niche}
            onChange={(event) => setNiche(event.target.value)}
            className={styles.input}
            placeholder="Faceless finance"
          />
        </label>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>Retention lever</span>
          <input
            value={retention}
            onChange={(event) => setRetention(event.target.value)}
            className={styles.input}
            placeholder="Hook sequencing"
          />
        </label>
        <div className={styles.actions}>
          <button className={styles.generate} onClick={handleGenerate}>
            Generate AI concepts
          </button>
          <button className={styles.add} onClick={handleManualAdd}>
            Quick add
          </button>
        </div>
      </div>

      <div className={styles.content}>
        <ul className={styles.ideaList}>
          {ideas.map((idea) => (
            <li key={idea.id}>
              <button
                className={`${styles.ideaButton} ${selected?.id === idea.id ? styles.activeIdea : ''}`}
                onClick={() => setSelected(idea)}
              >
                <span className={styles.ideaTitle}>{idea.title}</span>
                <span className={styles.ideaMeta}>
                  {formatLabels[idea.format]} • {kpiLabels[idea.kpi]}
                </span>
              </button>
            </li>
          ))}
        </ul>
        {selected && (
          <article className={styles.ideaDetail}>
            <span className={styles.detailLabel}>Hook</span>
            <h3 className={styles.detailTitle}>{selected.hook}</h3>
            <div className={styles.tags}>
              <span className={styles.tag}>{formatLabels[selected.format]}</span>
              <span className={styles.tag}>{kpiLabels[selected.kpi]} KPI</span>
            </div>
            <span className={styles.detailLabel}>Automation-ready outline</span>
            <ol className={styles.outline}>
              {selected.outline.map((point, index) => (
                <li key={index}>{point}</li>
              ))}
            </ol>
          </article>
        )}
      </div>
    </section>
  );
}
