import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BoxLoader } from '../../components/BoxLoader/BoxLoader'
import { PageHeader } from '../../components/PageHeader/PageHeader'
import { useOrders } from '../../data/useOrders'
import { toOrder } from '../../data/quote'
import { QuoteBuilder } from './QuoteBuilder'

export function QuotePage() {
  const { orders, addOrder } = useOrders()
  const navigate = useNavigate()
  const [saveError, setSaveError] = useState<string>()

  return (
    <>
      <PageHeader title="New customer quote" subtitle="Saved quotes appear in Orders." />
      {orders ? (
        <QuoteBuilder
          saveError={saveError}
          onSave={(form, spec) => {
            const order = toOrder(form, spec, orders)
            if (addOrder(order)) navigate(`/orders/${order.id}`)
            else setSaveError('This browser is blocking storage, so the quote could not be saved.')
          }}
        />
      ) : (
        <div style={{ textAlign: 'center' }}><BoxLoader label="Loading quote builder" /></div>
      )}
    </>
  )
}
