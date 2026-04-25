import Link from 'next/link'
import { Author } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function AuthorCard({ author }: { author: Author }) {
  const name = getMetafieldValue(author.metadata?.name) || author.title
  const bio = getMetafieldValue(author.metadata?.bio)
  const avatar = author.metadata?.profile_picture

  return (
    <Link
      href={`/authors/${author.slug}`}
      className="group block bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-accent hover:shadow-xl transition-all p-8 text-center"
    >
      {avatar ? (
        <img
          src={`${avatar.imgix_url}?w=240&h=240&fit=crop&auto=format,compress`}
          alt={name}
          className="w-24 h-24 rounded-full object-cover mx-auto mb-4 ring-4 ring-gray-100 group-hover:ring-accent transition"
        />
      ) : (
        <div className="w-24 h-24 rounded-full bg-gray-100 mx-auto mb-4 flex items-center justify-center text-3xl">
          👤
        </div>
      )}
      <h3 className="text-xl font-bold text-ink group-hover:text-accent transition">{name}</h3>
      {bio && <p className="text-gray-600 mt-2 line-clamp-3 text-sm">{bio}</p>}
    </Link>
  )
}