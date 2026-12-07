import { describe, expect, it } from 'vitest'
import { conversionRate, summarise } from './metrics'
import { seedOrders } from './orders'

const summary = summarise(seedOrders, '2026-12-07')

describe('summarise', () => {
  it('counts open and overdue orders', () => {
    expect(summary).toMatchObject({ open: 6, overdue: 2 })
  })
  it('separates quotes from accepted work', () => {
    expect(summary.quotedValue).toBe(2310 + 960)
    expect(summary.orderBook).toBe(1875 + 2400 + 1120 + 3450)
  })
  it('counts every order under exactly one status', () => {
    expect(summary.byStatus.reduce((n, s) => n + s.value, 0)).toBe(seedOrders.length)
  })
  it('ranks customers by accepted value, leaving out quotes', () => {
    expect(summary.topCustomers[0]).toEqual({ label: 'Placeholder Foods', value: 4980 })
    expect(summary.topCustomers.map((c) => c.label)).not.toContain('Test Cosmetics')
    expect(summary.topCustomers).toHaveLength(5)
  })
})

describe('conversionRate', () => {
  it('weights by quotes sent, and copes with none', () => {
    expect(conversionRate([{ sent: 10, won: 10 }, { sent: 30, won: 0 }])).toBe(25)
    expect(conversionRate([])).toBe(0)
  })
})
