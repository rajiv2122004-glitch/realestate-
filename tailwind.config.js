import { useState } from 'react';
import Link from 'next/link';
import { Search, Menu, X, Home, ChevronDown, Phone, Bell, User } from 'lucide-react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const navItems = [
    { label: 'Buy', href: '/search?purpose=sale', submenu: ['Apartments', 'Villas', 'Houses', 'Plots', 'Commercial'] },
    { label: 'Rent', href: '/search?purpose=rent', submenu: ['Apartments', 'PG / Co-living', 'Commercial', 'Warehouses'] },
    { label: 'New Projects', href: '/search?type=new' },
    { label: 'Commercial', href: '/search?type=commercial' },
    { label: 'Agents', href: '/agents' },
    { label: 'Articles', href: '/articles' },
  ];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      {/* Top bar */}
      <div className="bg-gray-900 text-gray-300 text-xs py-1 px-4 hidden md:flex justify-between items-center">
        <div className="flex gap-4">
          <span>📞 Toll Free: 1800-41-99099</span>
          <span>|</span>
          <span>🕐 Mon-Sat 9AM-9PM</span>
        </div>
        <div className="flex gap-4">
          <Link href="/post" className="hover:text-white transition-colors">Post Free Property</Link>
          <span>|</span>
          <Link href="/login" className="hover:text-white transition-colors">Login / Register</Link>
        </div>
      </div>

      {/* Main navbar */}
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-14">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: '#E84C1F' }}>
            <Home size={16} color="white" strokeWidth={2.5} />
          </div>
          <div className="leading-tight">
            <span className="font-bold text-xl" style={{ color: '#E84C1F' }}>99</span>
            <span className="font-bold text-xl text-gray-800">Niwas</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1 flex-1 mx-6">
          {navItems.map((item) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => setActiveDropdown(item.label)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                href={item.href}
                className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-700 hover:text-orange-600 rounded-md hover:bg-orange-50 transition-colors"
              >
                {item.label}
                {item.submenu && <ChevronDown size={12} />}
              </Link>
              {item.submenu && activeDropdown === item.label && (
                <div className="absolute top-full left-0 bg-white shadow-lg border border-gray-100 rounded-md py-1 min-w-40 z-50">
                  {item.submenu.map((sub) => (
                    <Link
                      key={sub}
                      href={`/search?q=${sub.toLowerCase().replace(/\s/g,'-')}`}
                      className="block px-4 py-2 text-sm text-gray-600 hover:bg-orange-50 hover:text-orange-600"
                    >
                      {sub}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <Link
            href="/post"
            className="hidden md:flex items-center gap-1 px-4 py-2 text-sm font-semibold rounded-full text-white transition-colors"
            style={{ background: '#E84C1F' }}
          >
            + Post Property <span className="text-orange-200 font-normal text-xs">FREE</span>
          </Link>
          <button className="p-2 text-gray-500 hover:text-orange-600 hidden md:flex">
            <Bell size={18} />
          </button>
          <button className="p-2 text-gray-500 hover:text-orange-600 hidden md:flex items-center gap-1 text-sm">
            <User size={18} />
          </button>
          <button
            className="md:hidden p-2 text-gray-600"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-2">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="block py-3 text-sm font-medium text-gray-700 border-b border-gray-50 last:border-0"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <div className="flex gap-3 py-3">
            <Link href="/post" className="flex-1 text-center py-2 text-sm font-semibold rounded-full text-white" style={{ background: '#E84C1F' }}>
              Post Property FREE
            </Link>
            <Link href="/login" className="flex-1 text-center py-2 text-sm font-semibold rounded-full border border-orange-500 text-orange-600">
              Login
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
