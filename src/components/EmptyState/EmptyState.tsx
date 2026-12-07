import type { ReactNode } from 'react'
import styles from './EmptyState.module.css'

export function EmptyState({ title, message, action }: { title: string; message: string; action?: ReactNode }) {
  return (
    <div className={styles.empty}>
      <h3>{title}</h3>
      <p className="muted">{message}</p>
      {action}
    </div>
  )
}
