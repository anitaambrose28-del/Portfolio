import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Anita's Portfolio",
  description: "CS student with ambitions",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={geist.className}>

        <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-md px-6 py-4">
          <div className="mx-auto flex max-w-5xl items-center justify-between">

            {/* Logo */}
            <span className="text-lg font-semibold tracking-wide text-green-900">
              <a href="#top">CHISOM ANITA AMBROSE</a>
            </span>

            {/* Navigation Links */}
 <div className="flex gap-12">
      {[
        ["Projects", "#projects"],
        ["Skills", "#skills"],
        ["Education", "#education"],
      ].map(([label, link]) => (
        <a
          key={label}
          href={link}
          className="text-sm font-medium tracking-wide text-gray-500 hover:text-green-700 transition-colors duration-300 relative"
        >
          <span className="after:absolute after:left-0 after:-bottom-2 after:h-[2px] after:w-0 after:bg-green-500 after:transition-all after:duration-00 hover:after:w-full">
            {label}
          </span>
        </a>
      ))}
    </div>


            {/* Contact Button */}
            <a
              href="mailto:anitaambrose28@gmail.com"
              className="rounded-full bg-green-200 px-5 py-2 text-sm font-medium text-green-900 transition-all duration-300 hover:bg-green-300 hover:shadow-md"
            >
              Contact↗
            </a>

          </div>
        </nav>

        {/* PAGE CONTENT */}
        <main>{children}</main>

        {/* FOOTER (ADDED CORRECTLY) */}
        <footer className="border-t border-gray-100 mt-16 py-8 px-6">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <span className="text-sm text-gray-400">
              © {new Date().getFullYear()} Anita Ambrose
            </span>
            <span className="text-sm text-gray-400">
              built with Next.js + Tailwind
            </span>
          </div>
        </footer>

      </body>
    </html>
  );
}