import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { findProduct } from '../data/products.js'

const CART_KEY = 'shop-site-cart'
const PROMO_KEY = 'shop-site-promo'

/** Доступные промокоды: код -> скидка в процентах. */
export const PROMO_CODES = { CLINE10: 10, SHOP5: 5 }

/** Бесплатная доставка от этой суммы (после скидки). */
export const FREE_DELIVERY_FROM = 5000
export const DELIVERY_PRICE = 390

const CartContext = createContext(null)

function loadEntries() {
  try {
    const parsed = JSON.parse(localStorage.getItem(CART_KEY) ?? '[]')
    if (!Array.isArray(parsed)) return []
    return parsed
      .map((entry) => ({
        id: Number(entry?.id),
        qty: Math.floor(Number(entry?.qty)),
      }))
      .filter((entry) => Number.isFinite(entry.id) && Number.isFinite(entry.qty) && entry.qty > 0)
      .filter((entry) => findProduct(entry.id))
  } catch {
    return []
  }
}

function loadPromo() {
  try {
    const code = localStorage.getItem(PROMO_KEY)
    return code && PROMO_CODES[code] ? code : null
  } catch {
    return null
  }
}

export function CartProvider({ children }) {
  const [entries, setEntries] = useState(loadEntries)
  const [promoCode, setPromoCode] = useState(loadPromo)

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(entries))
    } catch {
      /* localStorage может быть недоступен — корзина просто проживёт до перезагрузки */
    }
  }, [entries])

  useEffect(() => {
    try {
      if (promoCode) localStorage.setItem(PROMO_KEY, promoCode)
      else localStorage.removeItem(PROMO_KEY)
    } catch {
      /* noop */
    }
  }, [promoCode])

  const addItem = useCallback((productId, qty = 1) => {
    const amount = Math.max(1, Math.floor(Number(qty) || 1))
    setEntries((prev) => {
      const existing = prev.find((entry) => entry.id === productId)
      if (existing) {
        return prev.map((entry) =>
          entry.id === productId ? { ...entry, qty: entry.qty + amount } : entry,
        )
      }
      return [...prev, { id: productId, qty: amount }]
    })
  }, [])

  const setQty = useCallback((productId, qty) => {
    const amount = Math.floor(Number(qty) || 0)
    setEntries((prev) =>
      amount <= 0
        ? prev.filter((entry) => entry.id !== productId)
        : prev.map((entry) => (entry.id === productId ? { ...entry, qty: amount } : entry)),
    )
  }, [])

  const removeItem = useCallback((productId) => {
    setEntries((prev) => prev.filter((entry) => entry.id !== productId))
  }, [])

  const clearCart = useCallback(() => {
    setEntries([])
    setPromoCode(null)
  }, [])

  const applyPromo = useCallback((rawCode) => {
    const code = String(rawCode ?? '').trim().toUpperCase()
    if (!code) return { ok: false, message: 'Введите промокод' }
    if (!PROMO_CODES[code]) return { ok: false, message: 'Промокод не найден' }
    setPromoCode(code)
    return { ok: true, message: `Промокод ${code} применён: −${PROMO_CODES[code]}%` }
  }, [])

  const clearPromo = useCallback(() => setPromoCode(null), [])

  const value = useMemo(() => {
    const items = entries
      .map((entry) => {
        const product = findProduct(entry.id)
        return product ? { product, qty: entry.qty } : null
      })
      .filter(Boolean)

    const count = items.reduce((sum, item) => sum + item.qty, 0)
    const subtotal = items.reduce((sum, item) => sum + item.product.price * item.qty, 0)
    const promoPercent = promoCode ? PROMO_CODES[promoCode] ?? 0 : 0
    const discount = Math.round((subtotal * promoPercent) / 100)
    const delivery = items.length === 0 || subtotal - discount >= FREE_DELIVERY_FROM ? 0 : DELIVERY_PRICE
    const total = subtotal - discount + delivery

    return {
      items,
      count,
      subtotal,
      discount,
      promoCode,
      promoPercent,
      delivery,
      total,
      addItem,
      setQty,
      removeItem,
      clearCart,
      applyPromo,
      clearPromo,
    }
  }, [entries, promoCode, addItem, setQty, removeItem, clearCart, applyPromo, clearPromo])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart должен использоваться внутри <CartProvider>')
  }
  return context
}
