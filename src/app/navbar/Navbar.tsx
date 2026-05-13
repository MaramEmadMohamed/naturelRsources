"use client";

import { FaHeart, FaRegHeart } from "react-icons/fa";
import Link from "next/link";
import { Button } from "-/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "-/components/ui/sheet";
import * as VisuallyHidden from "@radix-ui/react-visually-hidden";
import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";
import Image from "next/image";

export default function Navbar() {
  const pathName = usePathname();
  const isActive = (path: string) => pathName === path;

  const linkStyle = (path: string) =>
    `relative px-1 py-2 transition-all duration-300 font-medium ${
      isActive(path)
        ? "text-blue-600 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-blue-600 after:rounded-full"
        : "text-gray-500 hover:text-blue-500"
    }`;

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="container mx-auto flex items-center justify-between h-16 md:h-20 px-6">
        
        {/* Logo Section */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative p-1 rounded-xl bg-blue-600 transition-transform group-hover:rotate-6">
            <Image
              src="/Aqua.png"
              alt="logo"
              width={40}
              height={40}
              className="rounded-lg bg-white"
            />
          </div>
          <span className="text-xl md:text-2xl font-extrabold tracking-tight text-blue-900">
            Aqua <span className="text-blue-500">Resources</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          <Link href="/" className={linkStyle("/")}>Home</Link>
          <Link href="/about" className={linkStyle("/about")}>About</Link>
          <Link href="/underwater" className={linkStyle("/underwater")}>Underwater</Link>
          <Link href="/resources" className={linkStyle("/resources")}>Resources</Link>
          <Link href="/quiz" className={linkStyle("/quiz")}>Deep Sea Challenge</Link>
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-3">
          <Link 
            href="/favorite" 
            className="hidden md:flex p-2.5 rounded-full hover:bg-red-50 text-gray-500 hover:text-red-600 transition-all border border-transparent hover:border-red-100"
          >
            {isActive("/favorite") ? <FaHeart className="w-5 h-5 text-red-600" /> : <FaRegHeart className="w-5 h-5" />}
          </Link>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="rounded-xl border-blue-100 hover:bg-blue-50">
                  <Menu className="w-6 h-6 text-blue-600" />
                </Button>
              </SheetTrigger>

              <SheetContent side="right" className="w-75 p-0 border-l border-blue-50">
                
                <VisuallyHidden.Root>
                  <SheetTitle>Navigation Menu</SheetTitle>
                </VisuallyHidden.Root>

                <div className="flex flex-col h-full bg-linear-to-b from-white to-blue-50/30">
                  {/* Mobile Header */}
                  <div className="p-6 border-b flex items-center gap-3">
                    <Image src="/Aqua.png" alt="logo" width={32} height={32} className="rounded-md" />
                    <span className="font-bold text-blue-900">Aqua Menu</span>
                  </div>

                  {/* Links List */}
                  <div className="flex flex-col p-6 gap-2">
                    {[
                      { name: "Home", path: "/" },
                      { name: "About", path: "/about" },
                      { name: "Underwater", path: "/underwater" },
                      { name: "Resources", path: "/resources" },
                      { name: "Deep Sea Challenge", path: "/quiz" },
                    ].map((link) => (
                      <Link
                        key={link.path}
                        href={link.path}
                        className={`flex items-center p-4 rounded-xl text-lg font-semibold transition-all ${
                          isActive(link.path)
                            ? "bg-blue-600 text-white shadow-lg shadow-blue-200"
                            : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"
                        }`}
                      >
                        {link.name}
                      </Link>
                    ))}
                  </div>

                  {/* Footer Action */}
                  <div className="mt-auto p-6 border-t bg-white/50">
                    <Link
                      href="/favorite"
                      className={`flex items-center justify-center gap-3 p-4 rounded-2xl font-bold transition-all ${
                        isActive("/favorite")
                          ? "bg-red-600 text-white shadow-lg shadow-red-100"
                          : "bg-red-50 text-red-600 hover:bg-red-100"
                      }`}
                    >
                      <FaHeart />
                      My Favorites
                    </Link>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

      </div>
    </nav>
  );
}