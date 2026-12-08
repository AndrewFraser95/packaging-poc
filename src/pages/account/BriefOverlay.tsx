/* Hero moment: the box folds while the account is "read", then the brief deals itself out. */
import { useEffect, useState } from 'react'
import { BoxLoader } from '../../components/BoxLoader/BoxLoader'
import { Button } from '../../components/Button/Button'
import { account, brief, notes, siteNames } from '../../data/account'
import styles from './AccountPage.module.css'

const steps = [`Reading ${notes.length} visit notes`, `Comparing ${siteNames.length} sites`, 'Checking open commitments']

export function BriefOverlay({ onClose, onSource }: { onClose: () => void; onSource: (id: string) => void }) {
  const [step, setStep] = useState(0)
  const ready = step >= steps.length

  useEffect(() => {
    if (ready) return
    const timer = setTimeout(() => setStep((s) => s + 1), 900)
    return () => clearTimeout(timer)
  }, [step, ready])

  return (
    <dialog ref={(d) => { if (d && !d.open) d.showModal() }} className={styles.brief} aria-label="Pre-meeting brief" onClose={onClose}>
      {ready ? (
        <>
          <h2>Your brief for {account.name}</h2>
          <ol>
            {brief.map((point, i) => (
              <li key={point.heading} style={{ animationDelay: `${i * 0.18}s` }}>
                <strong>{point.heading}</strong>
                <span>{point.text}</span>
                <button type="button" className={styles.source} onClick={() => onSource(point.source)}>Source note</button>
              </li>
            ))}
          </ol>
          <Button onClick={onClose}>Done</Button>
        </>
      ) : (
        <div className={styles.loading}>
          <BoxLoader size={220} label="Preparing brief" />
          <p>{steps[step]}…</p>
        </div>
      )}
    </dialog>
  )
}
