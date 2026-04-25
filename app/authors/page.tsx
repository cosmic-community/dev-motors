import { getAuthors } from '@/lib/cosmic'
import AuthorCard from '@/components/AuthorCard'

export const metadata = { title: 'Authors - Dev Motors' }

export default async function AuthorsPage() {
  const authors = await getAuthors()

  return (
    <div className="py-16">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-ink">Our <span className="gradient-text">Authors</span></h1>
          <p className="text-gray-600 mt-4 text-lg">The minds behind the stories</p>
        </div>

        {authors.length === 0 ? (
          <p className="text-gray-500 text-center py-20">No authors yet.</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {authors.map(author => (
              <AuthorCard key={author.id} author={author} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}