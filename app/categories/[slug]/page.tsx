// app/categories/[slug]/page.tsx
import { getCategory, getCategories, getPostsByCategory, getMetafieldValue } from '@/lib/cosmic'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import PostCard from '@/components/PostCard'

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const category = await getCategory(slug)

  if (!category) notFound()

  const posts = await getPostsByCategory(category.id)
  const name = getMetafieldValue(category.metadata?.name) || category.title
  const description = getMetafieldValue(category.metadata?.description)

  return (
    <div>
      <section className="gradient-bg text-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-block px-4 py-1.5 bg-accent rounded-full text-sm font-semibold mb-4">CATEGORY</div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4">{name}</h1>
          {description && <p className="text-xl text-gray-300 max-w-2xl mx-auto">{description}</p>}
          <p className="mt-6 text-gray-400">{posts.length} {posts.length === 1 ? 'post' : 'posts'}</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          {posts.length === 0 ? (
            <p className="text-gray-500 text-center py-20">No posts in this category yet.</p>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map(post => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
          <div className="mt-12">
            <Link href="/categories" className="text-accent hover:text-accent-dark font-semibold">← All categories</Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export async function generateStaticParams() {
  const categories = await getCategories()
  return categories.map(c => ({ slug: c.slug }))
}