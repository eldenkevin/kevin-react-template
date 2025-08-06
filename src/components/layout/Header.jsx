function Header() {
  return (
    <header className="bg-base-500 border-b border-base-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <h1 className="text-xl font-bold text-white">My App</h1>
          </div>
          
          <nav className="flex space-x-4">
            <a href="/" className="text-base-200 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">
              Home
            </a>
            <a href="/about" className="text-base-200 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">
              About
            </a>
            <a href="/contact" className="text-base-200 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">
              Contact
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;