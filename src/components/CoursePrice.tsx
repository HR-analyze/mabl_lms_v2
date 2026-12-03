import { cn, formatPrice } from '@/lib/utils'
import type { Course } from '@/types'
import { isValidOriginalPrice } from '@/types/coursePricing'

export function CoursePrice({
  course: { price, originalPrice },
  className,
}: {
  course: Pick<Course, 'price' | 'originalPrice'>
  className?: string
}) {
  return (
    <span className={cn('inline-flex flex-col leading-tight', className)}>
      {isValidOriginalPrice(price, originalPrice) && (
        <span className="whitespace-nowrap text-sm text-ink-60">
          <span className="sr-only">Старая цена </span>
          <s>{formatPrice(originalPrice)}</s>
        </span>
      )}
      <span className="whitespace-nowrap">{formatPrice(price)}</span>
    </span>
  )
}
