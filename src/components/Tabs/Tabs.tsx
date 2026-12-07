import styles from './Tabs.module.css'

export function Tabs({ tabs, active, onChange }: { tabs: string[]; active: string; onChange: (tab: string) => void }) {
  return (
    <div className={styles.tabs}>
      {tabs.map((tab) => (
        <button key={tab} type="button" aria-pressed={tab === active} className={styles.tab} onClick={() => onChange(tab)}>
          {tab}
        </button>
      ))}
    </div>
  )
}
