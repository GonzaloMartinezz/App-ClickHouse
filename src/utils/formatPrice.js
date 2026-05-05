export const formatPrice = (amount, currency) => {
  if (currency === 'USD') {
    return `USD ${new Intl.NumberFormat('es-AR').format(amount)}`
  }
  return `$ ${new Intl.NumberFormat('es-AR').format(amount)}`
}

export const formatPriceFull = (price) => {
  const base = formatPrice(price.amount, price.currency)
  if (price.period === 'mensual') return `${base}/mes`
  return base
}
