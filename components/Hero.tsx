import Link from 'next/link'

export default function Hero({ postCount }: { postCount: number }) {
  return (
    <section className="gradient-bg text-white py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-orange-500 rounded-full blur-3xl"></div>
      </div>
      <div className="max-w-6xl mx-auto px-4 relative">
        <div className="max-w-3xl">
          <div className="inline-block px-4 py-1.5 bg-accent/20 border border-accent/30 rounded-full text-accent text-sm font-semibold mb-6">
            🏍️ {postCount} {postCount === 1 ? 'STORY' : 'STORIES'} IN THE GARAGE
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-none mb-6">
            Stories from <br />
            the <span className="gradient-text">developer's</span><br />
            garage
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl">
            A creative portfolio showcasing development insights, tutorials, and stories from passionate makers.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/posts" className="px-8 py-4 bg-accent hover:bg-accent-dark text-white font-bold rounded-lg transition">
              Read Posts →
            </Link>
            <Link href="/authors" className="px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold rounded-lg transition">
              Meet Authors
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}