import styles from './StatTile.module.css'

type Props = { label: string; value: string; delta?: string; trend?: 'up' | 'down'; good?: boolean }

export function StatTile({ label, value, delta, trend = 'up', good = trend === 'up' }: Props) {
  return (
    <div className={styles.tile}>
      <div className={styles.label}>{label}</div>
      <div className={styles.value}>{value}</div>
      {delta && (
        <div className={good ? styles.good : styles.bad}>
          {trend === 'up' ? '▲' : '▼'} {delta}
        </div>
      )}
    </div>
  )
}
