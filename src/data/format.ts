/** Whole pounds are shown without pence; anything else with two decimals. */
export const money = (value: number) => {
  const digits = Number.isInteger(value) ? 0 : 2
  return `£${value.toLocaleString('en-GB', { minimumFractionDigits: digits, maximumFractionDigits: digits })}`
}

export const shortDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
