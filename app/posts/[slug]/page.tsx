// app/posts/[slug]/page.tsx
import { getPost, getPosts } from '@/lib/cosmic'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getMetafieldValue } from '@/lib/cosmic'

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPost(slug)

  if (!post) notFound()

  const featuredImage = post.metadata?.featured_image
  const author = post.metadata?.author
  const category = post.metadata?.category
  const content = getMetafieldValue(post.metadata?.content)
  const excerpt = getMetafieldValue(post.metadata?.excerpt)
  const tags = getMetafieldValue(post.metadata?.tags)
  const tagList = tags ? tags.split(',').map(t => t.trim()).filter(Boolean) : []

  return (
    <article>
      {featuredImage && (
        <div className="relative h-[60vh] min-h-[400px] w-full overflow-hidden">
          <img
            src={`${featuredImage.imgix_url}?w=2400&h=1200&fit=crop&auto=format,compress`}
            alt={post.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16">
            <div className="max-w-4xl mx-auto">
              {category && (
                <Link href={`/categories/${category.slug}`} className="inline-block px-4 py-1.5 bg-accent text-white text-sm font-semibold rounded-full mb-4 hover:bg-accent-dark transition">
                  {getMetafieldValue(category.metadata?.name) || category.title}
                </Link>
              )}
              <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
                {getMetafieldValue(post.metadata?.title) || post.title}
              </h1>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-4xl mx-auto px-4 py-16">
        {!featuredImage && (
          <>
            {category && (
              <Link href={`/categories/${category.slug}`} className="inline-block px-4 py-1.5 bg-accent text-white text-sm font-semibold rounded-full mb-4">
                {getMetafieldValue(category.metadata?.name) || category.title}
              </Link>
            )}
            <h1 className="text-4xl md:text-6xl font-bold text-ink mb-6">
              {getMetafieldValue(post.metadata?.title) || post.title}
            </h1>
          </>
        )}

        {author && (
          <div className="flex items-center gap-4 py-6 border-y border-gray-200 mb-10">
            {author.metadata?.profile_picture && (
              <img
                src={`${author.metadata.profile_picture.imgix_url}?w=120&h=120&fit=crop&auto=format,compress`}
                alt={getMetafieldValue(author.metadata?.name) || author.title}
                className="w-14 h-14 rounded-full object-cover"
              />
            )}
            <div>
              <Link href={`/authors/${author.slug}`} className="font-semibold text-ink hover:text-accent transition">
                {getMetafieldValue(author.metadata?.name) || author.title}
              </Link>
              <p className="text-sm text-gray-500">
                {new Date(post.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>
          </div>
        )}

        {excerpt && (
          <p className="text-xl md:text-2xl text-gray-700 leading-relaxed mb-10 font-light">
            {excerpt}
          </p>
        )}

        {content && (
          <div
            className="prose prose-lg max-w-none prose-headings:text-ink prose-a:text-accent hover:prose-a:text-accent-dark"
            dangerouslySetInnerHTML={{ __html: content }}
          />
        )}

        {tagList.length > 0 && (
          <div className="mt-12 pt-8 border-t border-gray-200">
            <div className="flex flex-wrap gap-2">
              {tagList.map(tag => (
                <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="mt-16">
          <Link href="/posts" className="inline-flex items-center gap-2 text-accent hover:text-accent-dark font-semibold">
            ← Back to all posts
          </Link>
        </div>
      </div>
    </article>
  )
}

export async function generateStaticParams() {
  const posts = await getPosts()
  return posts.map(post => ({ slug: post.slug }))
}