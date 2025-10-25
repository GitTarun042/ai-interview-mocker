"use client";

import React from 'react';
import { UserButton } from '@clerk/nextjs';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

function DashboardLayout({ children }) {
  const path = usePathname();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with Enhanced Hover Effects */}
      <header className="bg-white border-b sticky top-0 z-50 shadow-sm backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            {/* Logo with Hover Effect */}
            <Link href="/dashboard" className="flex items-center gap-3 group">
              <div className="w-10 h-10 bg-linear-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <span className="text-white font-bold text-xl">AI</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
                  AI Interview Mocker
                </h1>
                <p className="text-xs text-gray-500">Practice Makes Perfect</p>
              </div>
            </Link>

            {/* Navigation + User - Space Between */}
            <div className="flex items-center gap-8">
              {/* Navigation Links */}
              <nav className="hidden md:flex items-center gap-2">
                <NavLink href="/dashboard" active={path === '/dashboard'}>
                  Dashboard
                </NavLink>
                <NavLink href="/dashboard/questions" active={path === '/dashboard/questions'}>
                  Questions
                </NavLink>
                <NavLink href="/dashboard/upgrade" active={path === '/dashboard/upgrade'}>
                  <span className="flex items-center gap-1">
                    Upgrade
                    <span className="text-xs bg-linear-to-r from-yellow-400 to-orange-500 text-white px-2 py-0.5 rounded-full font-bold">
                      PRO
                    </span>
                  </span>
                </NavLink>
                <NavLink href="/dashboard/how-it-works" active={path === '/dashboard/how-it-works'}>
                  How it Works
                </NavLink>
              </nav>

              {/* User Button */}
              <div className="hover:scale-105 transition-transform">
                <UserButton afterSignOutUrl="/" />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {children}
      </main>
    </div>
  );
}

// Enhanced Nav Link Component
function NavLink({ href, active, children }) {
  return (
    <Link 
      href={href}
      className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
        active 
          ? 'text-blue-600 bg-blue-50' 
          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
      }`}
    >
      {children}
      {active && (
        <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1/2 h-0.5 bg-linear-to-r from-blue-600 to-purple-600 rounded-full" />
      )}
    </Link>
  );
}

export default DashboardLayout;
