"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/listed-books", label: "Listed Books" },
  { href: "/pages-to-read", label: "Pages to Read" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="w-full">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-8 py-6 lg:px-[135px]">
        <Link href="/" className="font-sans text-[28px] font-bold text-[#131313]">
          Book Vibe
        </Link>

        <nav className="hidden items-center gap-4 md:flex">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={
                  isActive
                    ? "rounded-lg border border-[#23be0a] px-5 py-3.5 text-lg font-semibold text-[#23be0a]"
                    : "px-[17px] py-3.5 text-lg font-normal text-[#131313]/80 transition-colors hover:text-[#23be0a]"
                }
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-4">
          <button className="rounded-lg bg-[#23be0a] px-7 py-[18px] text-lg font-semibold text-white">
            Sign In
          </button>
          <button className="rounded-lg bg-[#59c6d2] px-7 py-[18px] text-lg font-semibold text-white">
            Sign Up
          </button>
        </div>
      </div>
    </header>
  );
}
