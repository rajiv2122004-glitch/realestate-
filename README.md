import Link from 'next/link';
import { Home, Facebook, Twitter, Instagram, Youtube, Linkedin } from 'lucide-react';

export default function Footer() {
  const sections = [
    {
      title: 'Properties',
      links: ['Buy Property', 'Rent Property', 'New Projects', 'Commercial Property', 'PG / Hostel', 'Plot / Land'],
    },
    {
      title: 'Popular Cities',
      links: ['Mumbai', 'Bangalore', 'Hyderabad', 'Delhi NCR', 'Pune', 'Chennai', 'Kolkata', 'Ahmedabad'],
    },
    {
      title: 'Services',
      links: ['Post Property', 'Home Loans', 'Vastu Tips', 'Property Valuation', 'Legal Help', 'Interior Design'],
    },
    {
      title: 'Company',
      links: ['About Us', 'Careers', 'Press', 'Advertise', 'Privacy Policy', 'Terms of Use'],
    },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: '#E84C1F' }}>
                <Home size={16} color="white" />
              </div>
              <span className="font-bold text-xl">
                <span style={{ color: '#FF6B3D' }}>99</span>
                <span className="text-white">Niwas</span>
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              India's No.1 property portal. Find the perfect home with verified listings across 80+ cities.
            </p>
            <div className="flex gap-3">
              {[Facebook, Twitter, Instagram, Youtube, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors">
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {sections.map(s => (
            <div key={s.title}>
              <h4 className="font-semibold text-white text-sm mb-3">{s.title}</h4>
              <ul className="space-y-2">
                {s.links.map(link => (
                  <li key={link}>
                    <Link href="#" className="text-sm text-gray-400 hover:text-orange-400 transition-colors">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* App download */}
        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-white mb-2">Download the 99Niwas App</p>
            <div className="flex gap-3">
              <a href="#" className="flex items-center gap-2 bg-gray-700 hover:bg-gray-600 rounded-lg px-3 py-1.5 transition-colors">
                <span className="text-lg">📱</span>
                <div>
                  <p className="text-xs text-gray-400">Get it on</p>
                  <p className="text-xs font-semibold text-white">Google Play</p>
                </div>
              </a>
              <a href="#" className="flex items-center gap-2 bg-gray-700 hover:bg-gray-600 rounded-lg px-3 py-1.5 transition-colors">
                <span className="text-lg">🍎</span>
                <div>
                  <p className="text-xs text-gray-400">Download on</p>
                  <p className="text-xs font-semibold text-white">App Store</p>
                </div>
              </a>
            </div>
          </div>
          <p className="text-xs text-gray-500 text-center">
            © {new Date().getFullYear()} 99Niwas. All rights reserved. Real estate platform for India.
          </p>
        </div>
      </div>
    </footer>
  );
}
