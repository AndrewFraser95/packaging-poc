import { Card } from '../../components/Card/Card'
import { Logo } from '../../components/Logo/Logo'

const colours = [
  ['Brand red', '--brand-red'], ['Brand navy', '--brand-navy'], ['Brand lime', '--brand-lime'],
  ['Lime text', '--lime-text'], ['Text', '--text'], ['Muted text', '--text-muted'],
  ['Surface', '--surface'], ['Border', '--border'], ['Cardboard', '--cardboard'],
]

const token = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim()

export function Colours() {
  return (
    <div className="stack">
      <Card title="Logo (placeholder)"><Logo /></Card>
      <Card title="Brand gradient">
        <div style={{ height: 48, borderRadius: 'var(--radius)', background: 'var(--brand-gradient)' }} />
      </Card>
      <div className="grid">
        {colours.map(([name, variable]) => (
          <Card key={variable}>
            <div style={{ height: 64, borderRadius: 'var(--radius)', border: '1px solid var(--border)', background: `var(${variable})` }} />
            <strong>{name}</strong>
            <div className="muted">{variable} · {token(variable)}</div>
          </Card>
        ))}
      </div>
    </div>
  )
}

export function Typography() {
  return (
    <Card>
      <h1>Heading 1, 28px</h1>
      <h2>Heading 2, 20px</h2>
      <h3>Heading 3, 16px</h3>
      <p>Body, 15px. Double-wall corrugated, 400 × 300 × 200 mm, two-colour print.</p>
      <p className="muted">Muted text for hints and secondary detail.</p>
    </Card>
  )
}

export function Spacing() {
  return (
    <Card>
      {[4, 8, 12, 16, 24, 32, 48].map((px, i) => (
        <div className="row" key={px} style={{ marginBottom: 8 }}>
          <code style={{ width: 150 }}>--space-{i + 1} · {px}px</code>
          <span style={{ width: px, height: 16, background: 'var(--brand-navy)' }} />
        </div>
      ))}
    </Card>
  )
}
