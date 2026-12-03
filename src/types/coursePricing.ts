export const originalPriceError = 'Старая цена должна быть выше действующей.'

export function isValidOriginalPrice(price: number, originalPrice: unknown): originalPrice is number {
  return Number.isFinite(price) && price >= 0 &&
    typeof originalPrice === 'number' && Number.isFinite(originalPrice) && originalPrice > price
}
