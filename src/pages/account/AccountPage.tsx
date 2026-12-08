import { useState } from 'react'
import { Button } from '../../components/Button/Button'
import { Card } from '../../components/Card/Card'
import { Drawer } from '../../components/Drawer/Drawer'
import { Input } from '../../components/Field/Field'
import { Modal } from '../../components/Modal/Modal'
import { PageHeader } from '../../components/PageHeader/PageHeader'
import { ScoreRing } from '../../components/ScoreRing/ScoreRing'
import { Tabs } from '../../components/Tabs/Tabs'
import { account, actions, clauses, needs, notes, signals, siteNames, sites, unraised } from '../../data/account'
import { BriefOverlay } from './BriefOverlay'
import styles from './AccountPage.module.css'

const tabs = ['Pulse', 'Needs map', 'Contract']
const noteById = (id: string) => notes.find((n) => n.id === id)!

export function AccountPage() {
  const [tab, setTab] = useState(tabs[0])
  const [briefing, setBriefing] = useState(false)
  const [open, setOpen] = useState<{ title: string; ids: string[] } | null>(null)
  const [clause, setClause] = useState(clauses[0].ref)
  const [done, setDone] = useState<string[]>([])
  const [wrapping, setWrapping] = useState(false)
  const [nextStep, setNextStep] = useState('')
  const [logged, setLogged] = useState<string[]>([])

  // Notional scoring: finished actions and recorded meetings lift the relationship.
  const score = Math.min(100, account.score + done.length * 7 + logged.length * 5)
  const showSource = (id: string) => setOpen({ title: 'Original visit note', ids: [id] })

  function saveMeeting() {
    setLogged((list) => [nextStep.trim() || 'Meeting recorded, no next step', ...list])
    setNextStep('')
    setWrapping(false)
    setTab('Pulse')
  }

  return (
    <>
      <PageHeader title={account.name} subtitle={`${account.segment} · ${siteNames.length} sites`} actions={<>
        <Button variant="secondary" onClick={() => setWrapping(true)}>Wrap up meeting</Button>
        <Button variant="success" onClick={() => setBriefing(true)}>✦ Brief me</Button>
      </>} />

      <div className="stack">
        <Card>
          <div className={styles.hero}>
            <ScoreRing value={score} label="Relationship" />
            <div className={`grid ${styles.sites}`}>
              {sites.map((site) => (
                <div key={site.name} className={site.up ? styles.up : styles.down}>
                  <span>{site.name}</span>
                  <strong>{site.trend}</strong>
                  <small>{site.note}</small>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <Tabs tabs={tabs} active={tab} onChange={setTab} />

        {tab === 'Pulse' && (
          <Card title="What changed">
            <ul className={styles.timeline}>
              {logged.map((text, i) => (
                <li key={logged.length - i} className={styles.fresh}>
                  <small>Just now · Meeting</small>
                  <strong>{text}</strong>
                </li>
              ))}
              {signals.map((s) => (
                <li key={s.text}>
                  <small>{s.date} · {s.kind}</small>
                  <strong>{s.text}</strong>
                  <span className="muted">{s.context}</span>
                </li>
              ))}
            </ul>
          </Card>
        )}

        {tab === 'Needs map' && (
          <>
            <Card title="Needs across sites">
              <div className={styles.map}>
                <table>
                  <thead>
                    <tr><th />{siteNames.map((s) => <th key={s}>{s}</th>)}</tr>
                  </thead>
                  <tbody>
                    {needs.map((need) => (
                      <tr key={need.name}>
                        <th scope="row">{need.name}</th>
                        {siteNames.map((site) => {
                          const ids = need.mentions.filter((id) => noteById(id).site === site)
                          return (
                            <td key={site}>
                              {ids.length > 0 && (
                                <button type="button" className={styles.dot} style={{ width: 26 + ids.length * 14, height: 26 + ids.length * 14 }} aria-label={`${need.name}, ${site}: ${ids.length} notes`} onClick={() => setOpen({ title: `${need.name} · ${site}`, ids })}>
                                  {ids.length}
                                </button>
                              )}
                            </td>
                          )
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="muted">Select a circle to read what was actually said.</p>
            </Card>
            <Card title="Worth asking about">
              <div className="grid">
                {unraised.map((u) => (
                  <div key={u.name} className={styles.ask}>
                    <strong>{u.name}</strong>
                    <span className="muted">{u.share}% of food and drink accounts raise this. They have not.</span>
                  </div>
                ))}
              </div>
            </Card>
          </>
        )}

        {tab === 'Contract' && (
          <>
            <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
              <Card title="In plain words">
                {clauses.map((c) => (
                  <button key={c.ref} type="button" className={styles.point} aria-pressed={c.ref === clause} onClick={() => setClause(c.ref)}>
                    <strong>{c.title}</strong>
                    <span>{c.summary}</span>
                  </button>
                ))}
              </Card>
              <Card title="Signed agreement">
                {clauses.map((c) => (
                  <p key={c.ref} ref={c.ref === clause ? (p) => p?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }) : undefined} className={c.ref === clause ? styles.marked : styles.clause}>
                    <strong>{c.ref} {c.title}.</strong> {c.text}
                  </p>
                ))}
              </Card>
            </div>
            <Card title="Actions from this agreement">
              {actions.map((a) => {
                const complete = done.includes(a.id)
                return (
                  <div key={a.id} className={styles.action}>
                    <span className={complete ? styles.struck : undefined}>{a.text}</span>
                    <small className="muted">{a.owner} · {complete ? 'Done' : a.due} · clause {a.ref}</small>
                    <Button size="sm" variant="secondary" onClick={() => setDone((d) => (complete ? d.filter((id) => id !== a.id) : [...d, a.id]))}>
                      {complete ? 'Undo' : 'Mark done'}
                    </Button>
                  </div>
                )
              })}
            </Card>
          </>
        )}
      </div>

      {briefing && <BriefOverlay onClose={() => setBriefing(false)} onSource={showSource} />}

      <Modal open={wrapping} title="Wrap up meeting" onClose={() => setWrapping(false)} actions={<>
        <Button variant="secondary" onClick={() => setWrapping(false)}>Cancel</Button>
        <Button onClick={saveMeeting}>Save to account</Button>
      </>}>
        <Input label="What was agreed next?" value={nextStep} onChange={(e) => setNextStep(e.target.value)} placeholder="e.g. Samples to Bristol by Friday" />
      </Modal>

      <Drawer open={open !== null} title={open?.title ?? ''} onClose={() => setOpen(null)}>
        {open?.ids.map((id) => {
          const n = noteById(id)
          return (
            <article key={id}>
              <h3>{n.title}</h3>
              <p className="muted">{n.date} · {n.site} · {n.who}</p>
              <p>{n.text}</p>
            </article>
          )
        })}
      </Drawer>
    </>
  )
}
