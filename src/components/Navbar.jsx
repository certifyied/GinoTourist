
import React, { useState, useEffect } from 'react';
import {
  Menu,
  X,
  ArrowUpRight,
  PhoneCall,
} from 'lucide-react';

import { hotelInfo } from '../data/hotelData';

export default function Navbar({ onOpenBooking }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'Rooms', href: '#rooms' },
    { name: 'About', href: '#welcome' },
    { name: 'Amenities', href: '#amenities' },
    { name: 'Dining', href: '#dining' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header className="fixed top-3 left-0 right-0 z-50 px-3 transition-all duration-300 sm:top-5 sm:px-6">
        <div
          className={`mx-auto flex max-w-6xl items-center justify-between rounded-[15px] border px-4 py-3 transition-all duration-300 sm:px-6 ${
            scrolled
              ? 'border-[#E3DCCE] bg-white/95 shadow-lg backdrop-blur-md'
              : 'border-[#E7E0D3] bg-[#FAF7F2]/95 shadow-sm backdrop-blur-md'
          }`}
        >
          {/* BRAND LOGO */}
          <a href="#hero" className="group flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-moss-700 text-white shadow-sm transition-colors group-hover:bg-moss-800">
              <span className="font-editorial text-lg font-bold tracking-tight">
                G
              </span>
            </div>

            <div className="flex flex-col">
              <span className="font-editorial text-lg font-bold tracking-tight text-moss-900 transition-colors group-hover:text-moss-700 sm:text-xl">
                {hotelInfo.name}
              </span>

              <span className="-mt-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-brass-600">
                Kakkanad, Kochi
              </span>
            </div>
          </a>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden items-center gap-6 text-xs font-semibold uppercase tracking-wider text-neutral-700 md:flex lg:gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="group relative py-1 text-neutral-700 transition-colors hover:text-moss-800"
              >
                {link.name}

                <span className="absolute bottom-0 left-0 h-[2px] w-0 rounded-full bg-moss-700 transition-all duration-200 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* DESKTOP BOOKING BUTTON */}
          <div className="hidden items-center gap-2.5 sm:flex">
            <button
              type="button"
              onClick={() => onOpenBooking?.()}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-[15px] bg-moss-700 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all duration-200 hover:bg-moss-800 active:scale-95"
            >
              <span>Book Room</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* MOBILE CONTROLS */}
          <div className="flex items-center gap-2 sm:hidden">
            <button
              type="button"
              onClick={() => onOpenBooking?.()}
              className="rounded-[12px] bg-moss-700 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm"
            >
              Book
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="rounded-[12px] p-2 text-neutral-800 transition hover:bg-neutral-200/60"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE MENU DRAWER */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="absolute left-4 right-4 top-20 space-y-4 rounded-[15px] border border-[#E3DCCE] bg-[#FAF7F2] p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
              <span className="font-editorial text-lg font-bold text-moss-900">
                {hotelInfo.name}
              </span>

              <span className="text-xs font-semibold uppercase tracking-wider text-brass-600">
                Kakkanad
              </span>
            </div>

            <nav className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-1 text-sm font-semibold text-neutral-800 transition hover:text-moss-700"
                >
                  <span>{link.name}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-neutral-400" />
                </a>
              ))}
            </nav>

            <div className="space-y-2 border-t border-neutral-200 pt-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking?.();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-[15px] bg-moss-700 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm"
              >
                <span>Reserve Room / Desk Rate</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <a
                href={`tel:${hotelInfo.phone.replace(/[^0-9+]/g, '')}`}
                className="flex w-full items-center justify-center gap-2 rounded-[15px] border border-[#DDD5C7] bg-white py-2.5 text-xs font-semibold text-neutral-800 shadow-sm"
              >
                <PhoneCall className="h-3.5 w-3.5 text-moss-700" />
                <span>Call Desk: {hotelInfo.phone}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
