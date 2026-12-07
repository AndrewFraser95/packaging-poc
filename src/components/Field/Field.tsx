import { useId, type InputHTMLAttributes, type SelectHTMLAttributes } from 'react'
import styles from './Field.module.css'

type Common = { label: string; error?: string }

export function Input({ label, error, ...rest }: Common & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId()
  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      <input id={id} className={styles.control} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} {...rest} />
      {error && <span id={`${id}-error`} className={styles.error}>{error}</span>}
    </div>
  )
}

export function Select({ label, error, options, ...rest }: Common & SelectHTMLAttributes<HTMLSelectElement> & { options: string[] }) {
  const id = useId()
  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      <select id={id} className={styles.control} aria-invalid={!!error} {...rest}>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
      {error && <span className={styles.error}>{error}</span>}
    </div>
  )
}
