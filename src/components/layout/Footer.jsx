function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-base-500 border-t border-base-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-base-200 text-sm mb-4 md:mb-0">
            © {currentYear} My App. All rights reserved.
          </div>

          <div className="flex space-x-6">
            <a
              href="/privacy"
              className="text-base-200 hover:text-white text-sm transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              className="text-base-200 hover:text-white text-sm transition-colors"
            >
              Terms of Service
            </a>
            <a
              href="/help"
              className="text-base-200 hover:text-white text-sm transition-colors"
            >
              Help
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
