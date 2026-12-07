import { describe, expect, it } from 'vitest'
import { filterOrders, seedOrders, statusOf } from './orders'

const on = '2026-12-07'
const find = (id: string) => seedOrders.find((o) => o.id === id)!
const ids = (view: Parameters<typeof filterOrders>[1], search = '') => filterOrders(seedOrders, view, search, on).map((o) => o.id)

describe('statusOf', () => {
  it('marks unshipped work past its due date as overdue', () => {
    expect(statusOf(find('ORD-1040'), on)).toBe('Overdue')
  })
  it('is not overdue on the due date itself', () => {
    expect(statusOf(find('ORD-1040'), '2026-12-02')).toBe('In production')
  })
  it('never marks delivered orders overdue', () => {
    expect(statusOf(find('ORD-1039'), on)).toBe('Delivered')
  })
})

describe('filterOrders', () => {
  it('filters by view', () => {
    expect(ids('Overdue')).toEqual(['ORD-1040', 'ORD-1036'])
    expect(ids('Completed')).toEqual(['ORD-1039', 'ORD-1037'])
    expect(ids('Open')).toHaveLength(6)
  })
  it('searches customer, order and product, ignoring case', () => {
    expect(ids('All', ' bakery ')).toEqual(['ORD-1042', 'ORD-1037'])
    expect(ids('All', 'ord-1038')).toEqual(['ORD-1038'])
    expect(ids('Completed', 'tray')).toEqual(['ORD-1039'])
  })
})
