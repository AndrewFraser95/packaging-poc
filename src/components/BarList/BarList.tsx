import styles from './BarList.module.css'

type Props = { items: { label: string; value: number }[]; format?: (value: number) => string }

/** Ranked horizontal bars, for categories whose names are too long for a column chart. */
export function BarList({ items, format = String }: Props) {
  const max = Math.max(1, ...items.map((i) => i.value))
  return (
    <ul className={styles.list}>
      {items.map((item) => (
        <li key={item.label}>
          <span>{item.label}</span>
          <span className={styles.track} aria-hidden="true">
            <span className={styles.bar} style={{ width: `${(item.value / max) * 100}%` }} />
          </span>
          <span className={styles.value}>{format(item.value)}</span>
        </li>
      ))}
    </ul>
  )
}
