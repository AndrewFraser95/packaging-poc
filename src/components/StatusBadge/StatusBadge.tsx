import styles from './StatusBadge.module.css'

export const statuses = ['Quoted', 'In production', 'Shipped', 'Delivered', 'Overdue'] as const
export type Status = (typeof statuses)[number]

const tone: Record<Status, string> = {
  Quoted: styles.neutral,
  'In production': styles.warning,
  Shipped: styles.info,
  Delivered: styles.success,
  Overdue: styles.danger,
}

export function StatusBadge({ status }: { status: Status }) {
  return <span className={`${styles.badge} ${tone[status]}`}>{status}</span>
}
