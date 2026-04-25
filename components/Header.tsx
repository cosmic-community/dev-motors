import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-40 backdrop-blur-md bg-white/90">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-ink rounded-lg flex items-center justify-center group-hover:bg-accent transition">
            <span className="text-white font-black text-xl">D</span>
          </div>
          <span className="font-black text-xl text-ink">
            Dev<span className="text-accent">Motors</span>
          </span>
        </Link>
        <nav className="flex items-center gap-6 text-sm font-semibold">
          <Link href="/posts" className="text-gray-600 hover:text-ink transition">Posts</Link>
          <Link href="/categories" className="text-gray-600 hover:text-ink transition">Categories</Link>
          <Link href="/authors" className="text-gray-600 hover:text-ink transition">Authors</Link>
        </nav>
      </div>
    </header>
  )
}