const priceFormatter = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0,
})

/** Форматирует число как цену в рублях: 12990 -> 12 990 ₽ */
export function formatPrice(value) {
  return priceFormatter.format(Number(value) || 0)
}

/** Склонение существительных: plural(3, ['товар', 'товара', 'товаров']) -> 'товара' */
export function plural(count, forms) {
  const n = Math.abs(Number(count)) % 100
  const n1 = n % 10
  if (n > 10 && n < 20) return forms[2]
  if (n1 > 1 && n1 < 5) return forms[1]
  if (n1 === 1) return forms[0]
  return forms[2]
}
