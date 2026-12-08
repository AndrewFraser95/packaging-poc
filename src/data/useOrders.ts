/* Stands in for a backend: a short delay, with stage changes kept in this browser. */
import { useEffect, useState } from 'react'
import { seedOrders, stages, type Order, type Stage } from './orders'

const KEY = "flintAdmin.orderStages";
const QUOTES_KEY = "flintAdmin.quotes";

function savedStages(): Record<string, Stage> {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '{}') ?? {}
  } catch {
    return {}
  }
}

function savedQuotes(): Order[] {
  try {
    const quotes = JSON.parse(localStorage.getItem(QUOTES_KEY) ?? '[]')
    return Array.isArray(quotes) ? quotes : []
  } catch {
    return []
  }
}

/** Newest first, so saved quotes sit above the seed orders. */
const load = (): Order[] => {
  const saved = savedStages()
  return [...savedQuotes().reverse(), ...seedOrders].map((o) => (stages.includes(saved[o.id]) ? { ...o, stage: saved[o.id] } : o))
}

export function useOrders() {
  const [orders, setOrders] = useState<Order[] | null>(null)

  useEffect(() => {
    const timer = setTimeout(() => setOrders(load()), 1500);
    return () => clearTimeout(timer)
  }, [])

  function setStage(id: string, stage: Stage) {
    try {
      localStorage.setItem(KEY, JSON.stringify({ ...savedStages(), [id]: stage }))
    } catch {
      // Storage blocked: the change still applies until the page reloads.
    }
    setOrders((current) => current && current.map((o) => (o.id === id ? { ...o, stage } : o)))
  }

  /** Returns false if the browser would not store it. */
  function addOrder(order: Order) {
    try {
      localStorage.setItem(QUOTES_KEY, JSON.stringify([...savedQuotes(), order]))
    } catch {
      return false
    }
    setOrders((current) => current && [order, ...current])
    return true
  }

  return { orders, setStage, addOrder }
}
