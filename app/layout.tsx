import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: 'Rijinstructeur Leerplatform',
  description: 'Studeer voor het rijinstructeur examen met theorie en oefenvragen.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl">
      <body>
        <nav className="bg-blue-700 text-white shadow-md">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
            <Link href="/" className="text-base sm:text-xl font-bold tracking-tight hover:text-blue-100 truncate shrink-0">
              Rijinstructeur Leerplatform
            </Link>
            <div className="flex gap-3 sm:gap-6 text-xs sm:text-sm font-medium shrink-0">
              <Link href="/" className="hover:text-blue-200 transition-colors">Home</Link>
              <Link href="/toets" className="hover:text-blue-200 transition-colors">Toets</Link>
              <Link href="/voortgang" className="hover:text-blue-200 transition-colors">Voortgang</Link>
            </div>
          </div>
        </nav>
        <main className="max-w-6xl mx-auto px-4 py-6 sm:py-8">
          {children}
        </main>
        <footer className="border-t border-gray-200 mt-12 py-6 text-center text-sm text-gray-500 px-4">
          © {new Date().getFullYear()} Rijinstructeur Leerplatform — Studiehulp voor het CBR-examen
        </footer>
      </body>
    </html>
  );
}
