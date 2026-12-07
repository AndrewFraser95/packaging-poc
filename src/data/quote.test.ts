import { describe, expect, it } from 'vitest'
import { seedOrders } from './orders'
import { estimate, type BoxSpec } from './pricing'
import { applyTemplate, blankQuote, specOf, toOrder, validate } from './quote'

const spec: BoxSpec = { style: 'Shipping box', length: 1000, width: 500, height: 500, material: 'Single-wall', print: 'None', quantity: 100 }
const filled = { ...blankQuote('2026-12-28'), company: ' New Co ', contact: 'Pat', email: 'pat@example.com' }

describe('estimate', () => {
  it('prices board, making and tooling', () => {
    // 2.5 m² x 1.2 = 3 m² at 0.65 = 1.95, plus 0.08 making = 2.03 per box
    expect(estimate(spec)).toMatchObject({ boxes: 203, setup: 40, total: 243, discount: 0 })
  })
  it('discounts the boxes but not the setup at a price break', () => {
    expect(estimate({ ...spec, quantity: 1000 })).toMatchObject({ boxes: 1928.5, setup: 40, discount: 0.05 })
  })
  it('adds print per box and as setup', () => {
    expect(estimate({ ...spec, print: 'One colour' })).toMatchObject({ boxes: 207, setup: 100 })
  })
})

describe('quote form', () => {
  it('fills the box fields from a style template', () => {
    expect(applyTemplate(filled, 'Folding carton')).toMatchObject({ company: ' New Co ', length: '90', print: 'Full colour' })
  })
  it('accepts a complete form', () => {
    expect(validate(filled, '2026-12-07')).toEqual({})
  })
  it('rejects missing details, bad numbers and past dates', () => {
    const errors = validate({ ...filled, company: ' ', email: 'pat', length: '', quantity: '99', due: '2026-12-06' }, '2026-12-07')
    expect(Object.keys(errors).sort()).toEqual(['company', 'due', 'email', 'length', 'quantity'])
  })
  it('prices the box before the customer details are entered', () => {
    expect(specOf(blankQuote('2026-12-28'))).not.toBeNull()
    expect(specOf({ ...filled, height: '5' })).toBeNull()
  })
  it('becomes a quoted order with the next number', () => {
    const order = toOrder(filled, specOf(filled)!, seedOrders)
    expect(order).toMatchObject({ id: 'ORD-1043', customer: 'New Co', stage: 'Quoted', size: '300 × 220 × 80 mm' })
    expect(order.total).toBe(estimate(specOf(filled)!).total)
  })
})
