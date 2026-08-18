"use client";

import { useState } from "react";

const navigation = [
  ["Projects", "#projects"],
  ["Skills", "#skills"],
  ["Education", "#education"],
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 px-4 py-3 backdrop-blur-md sm:px-6 sm:py-4">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-center justify-between gap-3">
          <a href="#top" className="text-sm font-semibold tracking-wide text-green-900 sm:text-lg" onClick={closeMenu}>
            CHISOM ANITA AMBROSE
          </a>

          <div className="hidden items-center gap-8 sm:flex lg:gap-12">
            {navigation.map(([label, link]) => (
              <a key={label} href={link} className="relative text-sm font-medium tracking-wide text-gray-500 transition-colors duration-300 hover:text-green-700">
                <span className="after:absolute after:-bottom-2 after:left-0 after:h-0.5 after:w-0 after:bg-green-500 after:transition-all hover:after:w-full">
                  {label}
                </span>
              </a>
            ))}
            <a href="mailto:anitaambrose28@gmail.com" className="rounded-full bg-pink-200 px-5 py-2 text-sm font-medium text-green-900 transition-all duration-300 hover:bg-pink-300 hover:shadow-md">
              Contact →
            </a>
          </div>

          <button
            type="button"
            className="inline-flex rounded-md p-2 text-green-900 transition-colors hover:bg-green-100 sm:hidden"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
          >
            <span className="sr-only">Menu</span>
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 fill-none stroke-current stroke-2">
              {isMenuOpen ? (
                <path strokeLinecap="round" d="m6 6 12 12M18 6 6 18" />
              ) : (
                <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>

        {isMenuOpen && (
          <div id="mobile-navigation" className="mt-4 border-t border-gray-200 pt-4 sm:hidden">
            <div className="flex flex-col gap-3">
              {navigation.map(([label, link]) => (
                <a key={label} href={link} onClick={closeMenu} className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-green-50 hover:text-green-700">
                  {label}
                </a>
              ))}
              <a href="mailto:anitaambrose28@gmail.com" onClick={closeMenu} className="mt-1 rounded-full bg-pink-200 px-5 py-3 text-center text-sm font-medium text-green-900 transition-colors hover:bg-pink-300">
                Contact →
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
