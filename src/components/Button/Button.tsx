import type { ButtonHTMLAttributes } from 'react'
import styles from './Button.module.css'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'success' | 'danger'
  size?: 'sm' | 'md'
}

export function Button({ variant = 'primary', size = 'md', type = 'button', className = '', ...rest }: Props) {
  return <button type={type} className={`${styles.button} ${styles[variant]} ${styles[size]} ${className}`} {...rest} />
}
