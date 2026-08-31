import React, { useState } from 'react';

const NavLink = ({ to, children, isActive }: { to: string; children: React.ReactNode; isActive?: boolean }) => {
  return (
    <a
      href={to}
      style={{
        color: isActive ? '#1a4fd6' : '#64748b',
        textDecoration: 'none',
        fontWeight: isActive ? '600' : '400',
        transition: 'color 0.3s',
      }}
    >
      {children}
    </a>
  );
};

export const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200/50"
    >
      <div className="max-w-[1200px] mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-xl font-bold text-[1a4fd6]">KC Overseas Education</h1>
        </div>
        <div className="hidden md:block flex items-center gap-8">
          <NavLink to="/" isActive>
            Home
          </NavLink>
          <NavLink to="#partner" isActive>
            Partner
          </NavLink>
          <NavLink to="#medical" isActive>
            MBBS
          </NavLink>
          <NavLink to="#countries" isActive>
            Countries
          </NavLink>
          <NavLink to="#contact" isActive>
            Contact
          </NavLink>
        </div>
        <button
          className="md:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <svg
            className="w-6 h-6 text-[1a4fd6]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
      </div>
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 top-16 left-0 right-0 z-40 bg-white flex flex-col items-center gap-8 py-8"
        >
          <NavLink to="/" isActive>
            Home
          </NavLink>
          <NavLink to="#partner" isActive>
            Partner
          </NavLink>
          <NavLink to="#medical" isActive>
            MBBS
          </NavLink>
          <NavLink to="#countries" isActive>
            Countries
          </NavLink>
          <NavLink to="#contact" isActive>
            Contact
          </NavLink>
          <button
            className="mt-8 w-full bg-[ff7043] text-white px-6 py-3 rounded-full font-semibold hover:opacity-90 transition-opacity"
          >
            Start Your Journey
          </button>
        </div>
      )}
    </nav>
  );
};