export function Footer() {
  return (
    <footer className="border-t bg-white">
      <div className="container py-6 text-sm text-gray-600">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p>© {new Date().getFullYear()} Mini E-Commerce. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a
              href="https://nextjs.org"
              target="_blank"
              rel="noreferrer"
              className="hover:text-brand"
            >
              Built with Next.js
            </a>
            <a
              href="https://tailwindcss.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-brand"
            >
              Tailwind CSS
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}


