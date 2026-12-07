/* The quote form's values, its validation, and turning it into an order. */
import type { Order } from './orders'
import { estimate, limits, styleTemplates, type BoxSpec, type Material, type Print, type Style } from './pricing'

export type QuoteForm = {
  company: string
  contact: string
  email: string
  style: Style
  length: string
  width: string
  height: string
  material: Material
  print: Print
  quantity: string
  due: string
}
export type Errors = Partial<Record<keyof QuoteForm, string>>

/** Picking a style fills in its usual size, material and print. */
export function applyTemplate(form: QuoteForm, style: Style): QuoteForm {
  const { length, width, height, material, print } = styleTemplates[style]
  return { ...form, style, length: String(length), width: String(width), height: String(height), material: material as Material, print: print as Print }
}

export const blankQuote = (due: string): QuoteForm =>
  applyTemplate({ company: '', contact: '', email: '', quantity: '1000', due } as QuoteForm, 'Mailer box')

export function validate(form: QuoteForm, today: string): Errors {
  const errors: Errors = {}
  if (!form.company.trim()) errors.company = 'Enter the company name'
  if (!form.contact.trim()) errors.contact = 'Enter a contact name'
  if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) errors.email = 'Enter a valid email address'
  for (const key of ['length', 'width', 'height', 'quantity'] as const) {
    const { min, max } = key === 'quantity' ? limits.quantity : limits.dimension
    const value = Number(form[key])
    if (!Number.isInteger(value) || value < min || value > max) {
      errors[key] = `Whole number from ${min.toLocaleString('en-GB')} to ${max.toLocaleString('en-GB')}`
    }
  }
  if (!form.due || form.due < today) errors.due = 'Choose today or later'
  return errors
}

/** The priced box, or null while the size or quantity is not usable. */
export function specOf(form: QuoteForm): BoxSpec | null {
  const errors = validate(form, '')
  if (errors.length || errors.width || errors.height || errors.quantity) return null
  const { style, material, print } = form
  return { style, material, print, length: Number(form.length), width: Number(form.width), height: Number(form.height), quantity: Number(form.quantity) }
}

export function toOrder(form: QuoteForm, spec: BoxSpec, existing: Order[]): Order {
  const last = Math.max(1000, ...existing.map((o) => Number(o.id.replace('ORD-', ''))))
  return {
    id: `ORD-${last + 1}`,
    customer: form.company.trim(),
    contact: form.contact.trim(),
    email: form.email.trim(),
    product: spec.style,
    size: `${spec.length} × ${spec.width} × ${spec.height} mm`,
    material: spec.material,
    print: spec.print,
    quantity: spec.quantity,
    total: estimate(spec).total,
    due: form.due,
    stage: 'Quoted',
  }
}
