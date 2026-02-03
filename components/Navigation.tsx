import Link from 'next/link';
import Logo from './Logo';

export default function Navigation() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-8 py-6">
      <nav className="flex items-center justify-between max-w-6xl mx-auto">
        <Link href="/" className="hover:opacity-70 transition-opacity">
          <Logo size="small" />
        </Link>
        <div className="flex gap-8">
          <Link
            href="/"
            className="text-text/70 hover:text-text transition-colors text-sm tracking-wide"
          >
            Home
          </Link>
          <Link
            href="/research"
            className="text-text/70 hover:text-text transition-colors text-sm tracking-wide"
          >
            Research
          </Link>
        </div>
      </nav>
    </header>
  );
}
