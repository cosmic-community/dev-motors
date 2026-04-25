import Link from 'next/link'
import { Post } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function PostCard({ post, featured = false }: { post: Post; featured?: boolean }) {
  const featuredImage = post.metadata?.featured_image
  const excerpt = getMetafieldValue(post.metadata?.excerpt)
  const title = getMetafieldValue(post.metadata?.title) || post.title
  const category = post.metadata?.category
  const author = post.metadata?.author

  return (
    <Link
      href={`/posts/${post.slug}`}
      className="group block bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-accent hover:shadow-xl transition-all"
    >
      {featuredImage && (
        <div className={`relative overflow-hidden ${featured ? 'h-64' : 'h-52'}`}>
          <img
            src={`${featuredImage.imgix_url}?w=800&h=520&fit=crop&auto=format,compress`}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          />
          {category && (
            <span className="absolute top-4 left-4 px-3 py-1 bg-white/95 backdrop-blur text-ink text-xs font-bold rounded-full">
              {getMetafieldValue(category.metadata?.name) || category.title}
            </span>
          )}
        </div>
      )}
      <div className="p-6">
        <h3 className="text-xl font-bold text-ink group-hover:text-accent transition mb-3 line-clamp-2">
          {title}
        </h3>
        {excerpt && <p className="text-gray-600 line-clamp-3 mb-4">{excerpt}</p>}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          {author ? (
            <div className="flex items-center gap-2">
              {author.metadata?.profile_picture && (
                <img
                  src={`${author.metadata.profile_picture.imgix_url}?w=60&h=60&fit=crop&auto=format,compress`}
                  alt={getMetafieldValue(author.metadata?.name) || author.title}
                  className="w-7 h-7 rounded-full object-cover"
                />
              )}
              <span className="text-sm font-medium text-gray-700">
                {getMetafieldValue(author.metadata?.name) || author.title}
              </span>
            </div>
          ) : <span></span>}
          <span className="text-xs text-gray-500">
            {new Date(post.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </span>
        </div>
      </div>
    </Link>
  )
}