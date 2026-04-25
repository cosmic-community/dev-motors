import { getCategories, getMetafieldValue } from '@/lib/cosmic'
import Link from 'next/link'

export const metadata = { title: 'Categories - Dev Motors' }

export default async function CategoriesPage() {
  const categories = await getCategories()

  return (
    <div className="py-16">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-ink">All <span className="gradient-text">Categories</span></h1>
          <p className="text-gray-600 mt-4 text-lg">Explore content by topic</p>
        </div>

        {categories.length === 0 ? (
          <p className="text-gray-500 text-center py-20">No categories yet.</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map(cat => {
              const name = getMetafieldValue(cat.metadata?.name) || cat.title
              const description = getMetafieldValue(cat.metadata?.description)
              return (
                <Link
                  key={cat.id}
                  href={`/categories/${cat.slug}`}
                  className="group p-8 bg-white border-2 border-gray-100 rounded-2xl hover:border-accent hover:shadow-xl transition-all"
                >
                  <div className="w-12 h-12 bg-accent/10 group-hover:bg-accent rounded-xl flex items-center justify-center mb-4 transition">
                    <span className="text-2xl group-hover:scale-110 transition">🏷️</span>
                  </div>
                  <h2 className="text-2xl font-bold text-ink group-hover:text-accent transition mb-2">{name}</h2>
                  {description && <p className="text-gray-600 line-clamp-2">{description}</p>}
                </Link>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}