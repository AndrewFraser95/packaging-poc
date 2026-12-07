import type { ReactNode } from 'react'
import { AppSidebar, type NavGroup } from '../AppSidebar/AppSidebar'
import styles from './AppLayout.module.css'

export function AppLayout({ nav, children }: { nav: NavGroup[]; children: ReactNode }) {
  return (
    <div className={styles.layout}>
      <div className={styles.nav}>
        <AppSidebar groups={nav} />
      </div>
      <main className={styles.content}>{children}</main>
    </div>
  )
}
