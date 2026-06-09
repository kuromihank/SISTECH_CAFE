import Link from 'next/link';

export function Navbar() {
  return (
    <nav className="flex items-center justify-between px-12 py-6 border-b border-gray-200">
      <Link href="/" className="text-xl font-bold text-pink-500">
        SISTECH CAFE
      </Link>
      
      <ul className="flex items-center gap-8 font-medium text-gray-700">
        <li><Link href="/menu" className="hover:text-pink-500">Menu</Link></li>
        <li><Link href="/about" className="hover:text-pink-500">About Us</Link></li>
        <li><Link href="/promo" className="hover:text-pink-500">Promo</Link></li>
        <li>
          <Link href="/login" className="px-6 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition">
            Login
          </Link>
        </li>
      </ul>
    </nav>
  );
}