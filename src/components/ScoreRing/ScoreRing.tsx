import styles from './ScoreRing.module.css'

/** A 0 to 100 score that sweeps to its new value when it changes. */
export function ScoreRing({ value, label }: { value: number; label: string }) {
  return (
    <div className={styles.ring} role="img" aria-label={`${label}: ${value} out of 100`}>
      <svg viewBox="0 0 120 120">
        <circle cx="60" cy="60" r="52" className={styles.track} />
        <circle cx="60" cy="60" r="52" className={styles.value} pathLength={100} strokeDasharray={`${value} 100`} transform="rotate(-90 60 60)" />
      </svg>
      <div>
        <strong>{value}</strong>
        <span>{label}</span>
      </div>
    </div>
  )
}
