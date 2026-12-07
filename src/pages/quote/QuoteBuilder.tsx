/* The quote builder layout, shared by the live page and the library template. */
import { useState, type FormEvent } from 'react'
import { Button } from '../../components/Button/Button'
import { Card } from '../../components/Card/Card'
import { Input, Select } from '../../components/Field/Field'
import { StatTile } from '../../components/StatTile/StatTile'
import { money } from '../../data/format'
import { today } from '../../data/orders'
import { estimate, materials, prints, styleTemplates, type BoxSpec, type Material, type Print, type Style } from '../../data/pricing'
import { applyTemplate, blankQuote, specOf, validate, type QuoteForm } from '../../data/quote'
import styles from './QuoteBuilder.module.css'

const inThreeWeeks = () => {
  const date = new Date()
  date.setDate(date.getDate() + 21)
  return date.toLocaleDateString('en-CA') // yyyy-mm-dd in local time
}

type Props = {
  /** Leave out to show the layout with saving switched off. */
  onSave?: (form: QuoteForm, spec: BoxSpec) => void
  saveError?: string
}

export function QuoteBuilder({ onSave, saveError }: Props) {
  const [form, setForm] = useState(() => blankQuote(inThreeWeeks()))
  const [tried, setTried] = useState(false)
  const errors = validate(form, today())
  const spec = specOf(form)
  const price = spec && estimate(spec)

  const set = (changes: Partial<QuoteForm>) => setForm((f) => ({ ...f, ...changes }))
  /** Customer errors wait for a save attempt; number errors show straight away, as they blank the price. */
  const field = (key: keyof QuoteForm, live = false) => ({
    value: form[key],
    onChange: (e: { target: { value: string } }) => set({ [key]: e.target.value }),
    error: live || tried ? errors[key] : undefined,
  })

  function submit(event: FormEvent) {
    event.preventDefault()
    setTried(true)
    if (onSave && spec && Object.keys(errors).length === 0) onSave(form, spec)
  }

  return (
    <form className={styles.layout} onSubmit={submit} noValidate>
      <div className={`stack ${styles.fields}`}>
        <Card title="Customer">
          <div className="grid">
            <Input label="Company" autoComplete="off" {...field('company')} />
            <Input label="Contact name" autoComplete="off" {...field('contact')} />
            <Input label="Email" type="email" autoComplete="off" {...field('email')} />
          </div>
        </Card>
        <Card title="Box">
          <div className="grid">
            <Select label="Style template" options={Object.keys(styleTemplates)} value={form.style} onChange={(e) => setForm(applyTemplate(form, e.target.value as Style))} />
            <Select label="Material" options={Object.keys(materials)} value={form.material} onChange={(e) => set({ material: e.target.value as Material })} />
            <Select label="Print" options={Object.keys(prints)} value={form.print} onChange={(e) => set({ print: e.target.value as Print })} />
            <Input label="Length (mm)" type="number" {...field('length', true)} />
            <Input label="Width (mm)" type="number" {...field('width', true)} />
            <Input label="Height (mm)" type="number" {...field('height', true)} />
            <Input label="Quantity" type="number" {...field('quantity', true)} />
            <Input label="Due date" type="date" min={today()} {...field('due')} />
          </div>
        </Card>
      </div>
      <div className={styles.summary}>
        <Card title="Estimate">
          {spec && price ? (
            <>
              <StatTile label={`Total, ${spec.quantity.toLocaleString('en-GB')} boxes`} value={money(price.total)} />
              <dl className={styles.breakdown}>
                <div><dt>Boxes</dt><dd>{money(price.boxes)}</dd></div>
                <div><dt>Setup and tooling</dt><dd>{money(price.setup)}</dd></div>
                <div><dt>Per box, all in</dt><dd>£{price.unit.toFixed(price.unit < 1 ? 3 : 2)}</dd></div>
                {price.discount > 0 && <div><dt>Volume discount on boxes</dt><dd>{Math.round(price.discount * 100)}%</dd></div>}
              </dl>
              <p className="muted">Excludes VAT and delivery. Rates are placeholders.</p>
            </>
          ) : (
            <p className="muted">Enter a valid size and quantity to see a price.</p>
          )}
          <Button type="submit" variant="success" disabled={!onSave}>Save quote</Button>
          {tried && Object.keys(errors).length > 0 && <p role="alert" className={styles.alert}>Check the highlighted fields.</p>}
          {saveError && <p role="alert" className={styles.alert}>{saveError}</p>}
        </Card>
      </div>
    </form>
  )
}
