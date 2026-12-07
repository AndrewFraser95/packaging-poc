import { NavLink } from 'react-router-dom'
import { Logo } from '../Logo/Logo'
import styles from './AppSidebar.module.css'

export type NavGroup = { title?: string; items: { label: string; to: string }[] }

export function AppSidebar({ groups }: { groups: NavGroup[] }) {
  return (
    <nav className={styles.sidebar}>
      <Logo />
      {groups.map((group, i) => (
        <div key={group.title ?? i}>
          {group.title && <div className={styles.group}>{group.title}</div>}
          {group.items.map((item) => (
            <NavLink key={item.label} to={item.to} className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}>
              {item.label}
            </NavLink>
          ))}
        </div>
      ))}
    </nav>
  )
}
