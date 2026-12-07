/* Made-up rates for the proof of concept. Replace with the real price list. */

export const styleTemplates = {
  'Mailer box': { length: 300, width: 220, height: 80, material: 'Single-wall', print: 'One colour', boardFactor: 1.35, making: 0.12, tooling: 90 },
  'Shipping box': { length: 400, width: 300, height: 300, material: 'Double-wall', print: 'None', boardFactor: 1.2, making: 0.08, tooling: 40 },
  'Folding carton': { length: 90, width: 90, height: 120, material: 'Folding carton board', print: 'Full colour', boardFactor: 1.25, making: 0.05, tooling: 120 },
  'Rigid gift box': { length: 200, width: 200, height: 80, material: 'Folding carton board', print: 'Full colour', boardFactor: 1.8, making: 0.9, tooling: 180 },
}
/** Board price per square metre. */
export const materials = { 'Single-wall': 0.65, 'Double-wall': 1.1, 'Folding carton board': 0.9 }
export const prints = {
  None: { perBox: 0, setup: 0 },
  'One colour': { perBox: 0.04, setup: 60 },
  'Two colour': { perBox: 0.07, setup: 110 },
  'Full colour': { perBox: 0.18, setup: 250 },
}
/** Discount on the per-box cost, largest quantity first. Setup is never discounted. */
const breaks = [
  { from: 10000, discount: 0.18 },
  { from: 5000, discount: 0.12 },
  { from: 1000, discount: 0.05 },
]

export const limits = { dimension: { min: 20, max: 2000 }, quantity: { min: 100, max: 1_000_000 } }

export type Style = keyof typeof styleTemplates
export type Material = keyof typeof materials
export type Print = keyof typeof prints
export type BoxSpec = { style: Style; length: number; width: number; height: number; material: Material; print: Print; quantity: number }

const pence = (value: number) => Math.round(value * 100) / 100

export function estimate({ style, length, width, height, material, print, quantity }: BoxSpec) {
  const template = styleTemplates[style]
  // Surface area of the box in square metres, plus an allowance for flaps and waste.
  const area = ((2 * (length * width + length * height + width * height)) / 1_000_000) * template.boardFactor
  const discount = breaks.find((b) => quantity >= b.from)?.discount ?? 0
  const perBox = (area * materials[material] + template.making + prints[print].perBox) * (1 - discount)
  const setup = template.tooling + prints[print].setup
  const boxes = pence(perBox * quantity)
  const total = pence(boxes + setup)
  return { boxes, setup, total, unit: total / quantity, discount }
}
