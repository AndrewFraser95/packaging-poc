import type { ComponentType } from 'react'
import { AccountPage } from '../pages/account/AccountPage'
import * as c from './demos/components'
import * as f from './demos/foundations'
import * as p from './demos/pages'

export const groups = ['Foundations', 'Components', 'Page templates'] as const

type Entry = { group: (typeof groups)[number]; name: string; slug: string; description?: string; Demo: ComponentType }

export const entries: Entry[] = [
  { group: 'Foundations', name: 'Colours', slug: 'colours', description: 'Brand and interface colours, defined in theme/tokens.css.', Demo: f.Colours },
  { group: 'Foundations', name: 'Typography', slug: 'typography', Demo: f.Typography },
  { group: 'Foundations', name: 'Spacing', slug: 'spacing', Demo: f.Spacing },
  { group: 'Components', name: 'Box loader', slug: 'box-loader', description: 'A T-shaped net that folds into a box.', Demo: c.Loaders },
  { group: 'Components', name: 'Button', slug: 'button', Demo: c.Buttons },
  { group: 'Components', name: 'Input and select', slug: 'fields', Demo: c.Fields },
  { group: 'Components', name: 'Card', slug: 'card', Demo: c.Cards },
  { group: 'Components', name: 'Stat tile', slug: 'stat-tile', Demo: c.StatTiles },
  { group: 'Components', name: 'Status badge', slug: 'status-badge', description: 'Order states.', Demo: c.Badges },
  { group: 'Components', name: 'Table', slug: 'table', Demo: c.Tables },
  { group: 'Components', name: 'Tabs', slug: 'tabs', Demo: c.TabsDemo },
  { group: 'Components', name: 'Modal', slug: 'modal', Demo: c.Modals },
  { group: 'Components', name: 'Page header', slug: 'page-header', Demo: c.PageHeaders },
  { group: 'Components', name: 'App sidebar', slug: 'app-sidebar', Demo: c.Sidebars },
  { group: 'Components', name: 'Empty state', slug: 'empty-state', Demo: c.EmptyStates },
  { group: 'Components', name: 'Charts', slug: 'charts', description: 'Single-series bar and line.', Demo: c.Charts },
  { group: 'Components', name: 'Bar list', slug: 'bar-list', description: 'Horizontal bars for named categories.', Demo: c.BarLists },
  { group: 'Components', name: 'Drawer', slug: 'drawer', description: 'Side panel for source material.', Demo: c.Drawers },
  { group: 'Components', name: 'Score ring', slug: 'score-ring', Demo: c.ScoreRings },
  { group: 'Page templates', name: 'Orders', slug: 'page-orders', Demo: p.OrdersPage },
  { group: 'Page templates', name: 'Quote builder', slug: 'page-quote', Demo: p.QuotePage },
  { group: 'Page templates', name: 'Metrics', slug: 'page-metrics', Demo: p.MetricsPage },
  { group: 'Page templates', name: 'Account view', slug: 'page-account', Demo: AccountPage },
]
