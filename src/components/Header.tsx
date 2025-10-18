export default function Header() {
  return (
    <header className="w-full border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">
          Rudra’s Blog
        </h1>

        <nav className="hidden md:flex space-x-6 text-gray-600 dark:text-gray-300 text-sm font-medium">
          <a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">Home</a>
          <a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">Posts</a>
          <a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">About</a>
          <a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">Contact</a>
        </nav>
      </div>
    </header>
  )
}
