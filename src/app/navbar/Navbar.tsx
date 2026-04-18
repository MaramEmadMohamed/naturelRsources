"use client";

import { FaHeart, FaRegHeart } from "react-icons/fa";
import Link from "next/link";
import { Button } from "-/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "-/components/ui/sheet";
import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";
import Image from "next/image";

export default function Navbar() {
  const pathName = usePathname();

  const isActive = (path: string) => pathName === path;

  const linkStyle = (path: string) =>
    `transition pb-1 ${
      isActive(path)
        ? "text-blue-600 font-semibold border-b-2 border-blue-600"
        : "text-gray-600 hover:text-blue-600"
    }`;

  return (
    <nav className="fixed top-0 w-full z-50 shadow-2xl bg-white/60 backdrop-blur-xl">
      <div className="container mx-auto flex items-center justify-between h-16 px-6 font-bold">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="p-0.5 rounded-xl bg-linear-to-r from-blue-600 to-cyan-400">
            <Image
              src="/Aqua.png"
              alt="logo"
              width={55}
              height={50}
              className="rounded-xl bg-white p-1"
            />
          </div>

          <span className="text-xl font-semibold bg-linear-to-r from-blue-700 to-cyan-600 bg-clip-text text-transparent">
            Aqua Resources
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden sm:flex items-center gap-8">
          <Link href="/" className={linkStyle("/")}>Home</Link>
          <Link href="/about" className={linkStyle("/about")}>About</Link>
          <Link href="/underwater" className={linkStyle("/underwater")}>Underwater</Link>
          <Link href="/resources" className={linkStyle("/resources")}>Resources</Link>
        </div>

        {/* Right Side */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="/favorite" className="hover:text-red-600 transition">
            <FaRegHeart />
          </Link>
        </div>

        {/* Mobile Menu */}
        <div className="sm:hidden ml-auto">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full bg-white/60 backdrop-blur-md border hover:bg-white/80 transition"
              >
                <Menu className="w-5 h-5 text-gray-700" />
              </Button>
            </SheetTrigger>

            <SheetContent
              side="right"
              className="w-72 bg-white/80 backdrop-blur-xl border-l"
            >
              <div className="flex flex-col h-full justify-between py-8 px-4">

                {/* Links */}
                <div className="flex flex-col gap-6 text-lg">
                  <Link href="/" className={linkStyle("/")}>Home</Link>
                  <Link href="/about" className={linkStyle("/about")}>About</Link>
                  <Link href="/underwater" className={linkStyle("/underwater")}>Underwater</Link>
                  <Link href="/resources" className={linkStyle("/resources")}>Resources</Link>

                  <Link
                    href="/favorite"
                    className={`flex items-center gap-2 ${linkStyle("/favorite")}`}
                  >
                    <FaHeart />
                    Favorite
                  </Link>
                </div>

              </div>
            </SheetContent>
          </Sheet>
        </div>

      </div>
    </nav>
  );
}