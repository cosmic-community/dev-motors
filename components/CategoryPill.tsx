import Link from 'next/link'
import { Category } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function CategoryPill({ category }: { category: Category }) {
  const name = getMetafieldValue(category.metadata?.name) || category.title
  return (
    <Link
      href={`/categories/${category.slug}`}
      className="px-5 py-2 bg-gray-100 hover:bg-ink hover:text-white text-ink font-semibold rounded-full transition"
    >
      {name}
    </Link>
  )
}