/* Sample monthly history. The mock orders are too few to produce it. */
export const history = [
  { month: 'Jun', revenue: 38200, sent: 31, won: 11 },
  { month: 'Jul', revenue: 41500, sent: 36, won: 15 },
  { month: 'Aug', revenue: 36900, sent: 28, won: 10 },
  { month: 'Sep', revenue: 47800, sent: 42, won: 19 },
  { month: 'Oct', revenue: 52300, sent: 45, won: 20 },
  { month: 'Nov', revenue: 49600, sent: 39, won: 17 },
]

export const revenue = history.map((m) => ({ label: m.month, value: m.revenue }))
export const quotes = history.map((m) => ({ label: m.month, value: m.sent }))
export const conversion = history.map((m) => ({ label: m.month, value: Math.round((m.won / m.sent) * 100) }))
