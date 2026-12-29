"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { HiMenuAlt4, HiX } from "react-icons/hi";

const navItems = [
  { name: "Listen", path: "/listen" },
  { name: "Events", path: "/events" },
  { name: "Media", path: "/media" },
  { name: "About", path: "/about" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setIsOpen(false);

  return (
    <nav className="fixed top-0 z-50 w-full bg-ink/90 backdrop-blur-sm">
      <div className="wrap flex h-18 items-center justify-between">
        <Link href="/" onClick={close} className="relative h-9 w-32">
          <Image src="/logo.png" alt="BADBEAT home" fill sizes="128px" className="object-contain object-left" priority />
        </Link>

        <div className="hidden items-center gap-9 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              aria-current={pathname === item.path ? "page" : undefined}
              className={`font-bold transition-colors hover:text-red ${pathname === item.path ? "text-red" : "text-white"}`}
            >
              {item.name}
            </Link>
          ))}
          <Link href="/bookings" className="bg-red px-5 py-2.5 font-bold text-black transition-colors hover:bg-white">
            Book
          </Link>
        </div>

        <button
          type="button"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          className="-mr-2 p-2 text-3xl md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <HiX /> : <HiMenuAlt4 />}
        </button>
      </div>

      {isOpen && (
        <div className="h-[calc(100dvh-4.5rem)] bg-ink px-5 py-8 md:hidden">
          <div className="flex flex-col gap-5">
            {[...navItems, { name: "Book", path: "/bookings" }].map((item) => (
              <Link key={item.path} href={item.path} onClick={close} className="py-1 text-5xl font-black tracking-tight">
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
