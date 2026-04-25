import { getPosts, getCategories } from '@/lib/cosmic'
import Hero from '@/components/Hero'
import PostCard from '@/components/PostCard'
import CategoryPill from '@/components/CategoryPill'
import Link from 'next/link'

export default async function Home() {
  const posts = await getPosts()
  const categories = await getCategories()
  const featuredPosts = posts.slice(0, 3)
  const recentPosts = posts.slice(3)

  return (
    <div>
      <Hero postCount={posts.length} />

      {categories.length > 0 && (
        <section className="py-12 border-b border-gray-100">
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-sm font-semibold uppercase tracking-wider text-gray-500">Browse by Category</span>
              <div className="flex-1 h-px bg-gray-200"></div>
            </div>
            <div className="flex flex-wrap gap-3">
              {categories.map(cat => (
                <CategoryPill key={cat.id} category={cat} />
              ))}
            </div>
          </div>
        </section>
      )}

      {featuredPosts.length > 0 && (
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex items-end justify-between mb-10">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-ink">Featured Stories</h2>
                <p className="text-gray-600 mt-2">Hand-picked stories from our garage</p>
              </div>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredPosts.map(post => (
                <PostCard key={post.id} post={post} featured />
              ))}
            </div>
          </div>
        </section>
      )}

      {recentPosts.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex items-end justify-between mb-10">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-ink">Recent Posts</h2>
                <p className="text-gray-600 mt-2">Fresh from the workshop</p>
              </div>
              <Link href="/posts" className="hidden md:inline-flex items-center gap-2 text-accent hover:text-accent-dark font-semibold">
                View all →
              </Link>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {recentPosts.map(post => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}