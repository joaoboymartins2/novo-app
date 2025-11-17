'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Mic, BookOpen, MessageCircle, AlertCircle, Calendar, Users, Crown } from 'lucide-react';

const navItems = [
  { href: '/', label: 'Início', icon: Home },
  { href: '/identificador', label: 'Choro', icon: Mic },
  { href: '/guia', label: 'Guia', icon: BookOpen },
  { href: '/chat', label: 'Chat', icon: MessageCircle },
  { href: '/socorro', label: 'Socorro', icon: AlertCircle },
  { href: '/rotina', label: 'Rotina', icon: Calendar },
  { href: '/comunidade', label: 'Comunidade', icon: Users },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop Navbar */}
      <nav className="hidden md:block fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-purple-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2 group">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <span className="text-white text-xl font-bold">M</span>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold text-purple-600">Mamãe Tranquila</span>
                <span className="text-xs text-gray-500">Guia Inteligente</span>
              </div>
            </Link>

            {/* Navigation Links */}
            <div className="flex items-center space-x-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-purple-400 to-pink-400 text-white shadow-lg'
                        : 'text-gray-600 hover:bg-purple-50 hover:text-purple-600'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-sm font-medium">{item.label}</span>
                  </Link>
                );
              })}
              <Link
                href="/premium"
                className="ml-4 flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-amber-400 to-orange-400 text-white rounded-xl shadow-lg hover:shadow-xl transition-all hover:scale-105"
              >
                <Crown className="w-4 h-4" />
                <span className="text-sm font-bold">Premium</span>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-t border-purple-100 shadow-lg">
        <div className="grid grid-cols-4 gap-1 px-2 py-2">
          {navItems.slice(0, 4).map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center justify-center py-2 px-1 rounded-xl transition-all ${
                  isActive
                    ? 'bg-gradient-to-br from-purple-400 to-pink-400 text-white shadow-md'
                    : 'text-gray-600'
                }`}
              >
                <Icon className="w-5 h-5 mb-1" />
                <span className="text-xs font-medium">{item.label}</span>
              </Link>
            );
          })}
        </div>
        <div className="grid grid-cols-4 gap-1 px-2 pb-2">
          {navItems.slice(4).map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center justify-center py-2 px-1 rounded-xl transition-all ${
                  isActive
                    ? 'bg-gradient-to-br from-purple-400 to-pink-400 text-white shadow-md'
                    : 'text-gray-600'
                }`}
              >
                <Icon className="w-5 h-5 mb-1" />
                <span className="text-xs font-medium">{item.label}</span>
              </Link>
            );
          })}
          <Link
            href="/premium"
            className="flex flex-col items-center justify-center py-2 px-1 bg-gradient-to-br from-amber-400 to-orange-400 text-white rounded-xl shadow-md"
          >
            <Crown className="w-5 h-5 mb-1" />
            <span className="text-xs font-bold">Premium</span>
          </Link>
        </div>
      </nav>

      {/* Spacer for fixed navbar */}
      <div className="h-16 hidden md:block" />
      <div className="h-32 md:hidden" />
    </>
  );
}
