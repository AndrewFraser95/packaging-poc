/* One notional account. Every person, company, note and clause here is made up. */

export const account = { name: 'Example Bakery', segment: 'Food and drink', score: 68 }

export const sites = [
  { name: 'Leeds', trend: '+14%', up: true, note: 'Mailer volumes rising' },
  { name: 'Bristol', trend: '-9%', up: false, note: '1 open service issue' },
  { name: 'Glasgow', trend: 'New', up: true, note: 'Site opens in March' },
]
export const siteNames = sites.map((s) => s.name)

export type Note = { id: string; date: string; site: string; who: string; title: string; text: string }

export const notes: Note[] = [
  { id: 'v1', date: '14 Sep', site: 'Leeds', who: 'Alex Reed, Operations', title: 'Line visit', text: 'Packing team lose time folding the current mailer. Asked if a crash-lock base is possible. Corners crush in transit on heavier orders.' },
  { id: 'v2', date: '2 Oct', site: 'Bristol', who: 'Priya Nair, Site manager', title: 'Damage review', text: 'Crushed corners again, mostly on the 6-cake box. Wants a stronger board without a big price rise. Asked about plastic-free window options.' },
  { id: 'v3', date: '21 Oct', site: 'Leeds', who: 'Dana Cole, Marketing', title: 'Brand catch-up', text: 'Seasonal print runs needed with a three week turnaround. Interested in plastic-free windows before summer.' },
  { id: 'v4', date: '9 Nov', site: 'Bristol', who: 'Priya Nair, Site manager', title: 'Follow-up call', text: 'Trial of double-wall agreed for the 6-cake box. Still waiting for samples. Assembly time and corner damage also raised again.' },
  { id: 'v5', date: '26 Nov', site: 'Glasgow', who: 'Alex Reed, Operations', title: 'New site planning', text: 'Glasgow opens in March. Needs the same mailer range, and quick assembly matters as the team will be new.' },
  { id: 'v6', date: '30 Nov', site: 'Leeds', who: 'Alex Reed, Operations', title: 'Peak season check-in', text: 'Folding the mailer is now the slowest step on the packing line. They want it fixed before spring.' },
  { id: 'v7', date: '3 Dec', site: 'Leeds', who: 'Dana Cole, Marketing', title: 'Gift range review', text: 'Temporary staff struggled to assemble the gift mailer. Asked again for something quicker.' },
]

export const needs = [
  { name: 'Faster assembly', mentions: ['v1', 'v6', 'v7', 'v4', 'v5'] },
  { name: 'Less transit damage', mentions: ['v1', 'v2', 'v4'] },
  { name: 'Plastic-free windows', mentions: ['v2', 'v3'] },
  { name: 'Short seasonal runs', mentions: ['v3'] },
]
/** Common in the segment, not yet raised by this customer. */
export const unraised = [
  { name: 'Recycled content targets', share: 72 },
  { name: 'Grease-resistant liners', share: 54 },
]

export const brief = [
  { heading: 'Lead with', text: 'Quick assembly. It has come up at all three sites.', source: 'v5' },
  { heading: 'You promised', text: 'Double-wall samples for Bristol. They are still waiting.', source: 'v4' },
  { heading: 'Still unanswered', text: 'Can we offer a plastic-free window before summer?', source: 'v3' },
  { heading: 'Watch out', text: 'Corner crushing keeps coming back at two sites and is not yet closed.', source: 'v2' },
  { heading: 'Opportunity', text: 'Glasgow opens in March and needs the full mailer range.', source: 'v5' },
]

export const signals = [
  { date: '5 Dec', kind: 'Web enquiry', text: 'Crash-lock mailer page viewed and enquiry sent', context: 'Part of an existing conversation: Leeds line visit, 14 Sep' },
  { date: '1 Dec', kind: 'Market', text: 'Example Bakery announces a Glasgow site', context: 'Could add a third delivery point' },
  { date: '24 Nov', kind: 'Competitor', text: 'A rival supplier launches a plastic-free window box', context: 'Matches an open need' },
]

export const clauses = [
  { ref: '4.1', title: 'Volume commitment', summary: 'At least 120,000 units a year.', text: 'The Customer shall order not fewer than 120,000 units in each Contract Year, measured across all Customer sites.' },
  { ref: '6.3', title: 'Price review', summary: 'Prices can change once a year, on 60 days’ notice.', text: 'Prices are fixed for each Contract Year. The Supplier may propose a revision no more than once annually by giving sixty (60) days’ written notice.' },
  { ref: '8.2', title: 'Specification changes', summary: 'Board changes need written approval first.', text: 'No change to board grade, material or construction shall be made without the prior written approval of the Customer’s Operations lead.' },
  { ref: '11.4', title: 'New sites', summary: 'New sites join on the same terms if added in writing.', text: 'Additional Customer sites may be brought within this Agreement on the same terms by written addendum signed by both parties.' },
]

export const actions = [
  { id: 'a1', text: 'Send Bristol double-wall samples', owner: 'Sales', due: 'Overdue', ref: '8.2' },
  { id: 'a2', text: 'Draft Glasgow site addendum', owner: 'Account manager', due: '15 Jan', ref: '11.4' },
  { id: 'a3', text: 'Give notice of price review', owner: 'Finance', due: '31 Jan', ref: '6.3' },
]
