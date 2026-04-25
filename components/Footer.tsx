export default function Footer() {
  return (
    <footer className="bg-ink text-white py-12 mt-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-black text-xl">
              Dev<span className="text-accent">Motors</span>
            </p>
            <p className="text-gray-400 text-sm mt-1">Stories from the developer's garage</p>
          </div>
          <p className="text-gray-500 text-sm">© {new Date().getFullYear()} Dev Motors. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}