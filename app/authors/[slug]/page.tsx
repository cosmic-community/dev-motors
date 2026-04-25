// app/authors/[slug]/page.tsx
import { getAuthor, getAuthors, getPostsByAuthor, getMetafieldValue } from '@/lib/cosmic'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import PostCard from '@/components/PostCard'

export default async function AuthorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const author = await getAuthor(slug)

  if (!author) notFound()

  const posts = await getPostsByAuthor(author.id)
  const name = getMetafieldValue(author.metadata?.name) || author.title
  const bio = getMetafieldValue(author.metadata?.bio)
  const email = getMetafieldValue(author.metadata?.email)
  const avatar = author.metadata?.profile_picture

  return (
    <div>
      <section className="gradient-bg text-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          {avatar && (
            <img
              src={`${avatar.imgix_url}?w=300&h=300&fit=crop&auto=format,compress`}
              alt={name}
              className="w-32 h-32 rounded-full object-cover mx-auto mb-6 ring-4 ring-accent"
            />
          )}
          <h1 className="text-5xl md:text-6xl font-bold mb-4">{name}</h1>
          {bio && <p className="text-xl text-gray-300 max-w-2xl mx-auto">{bio}</p>}
          {email && (
            <a href={`mailto:${email}`} className="inline-block mt-6 text-accent hover:text-white transition">
              {email}
            </a>
          )}
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-ink mb-8">Posts by {name}</h2>
          {posts.length === 0 ? (
            <p className="text-gray-500">No posts yet.</p>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map(post => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
          <div className="mt-12">
            <Link href="/authors" className="text-accent hover:text-accent-dark font-semibold">← All authors</Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export async function generateStaticParams() {
  const authors = await getAuthors()
  return authors.map(a => ({ slug: a.slug }))
}