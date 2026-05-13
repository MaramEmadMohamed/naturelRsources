"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-linear-to-br from-blue-600 via-blue-500 to-blue-400 text-white backdrop-blur-xl border-t">
      
      <div className="container mx-auto px-6 py-12">
        
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          
          {/* Brand */}
          <div>
            <h2 className="text-xl font-semibold bg-linear-to-r from-blue-300 to-cyan-200 bg-clip-text text-transparent">
              Aqua Resources
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-white/90">
              Innovative water solutions for a sustainable future. We provide smart technologies for resource management.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold mb-4 text-white">Company</h3>
            <ul className="space-y-2 text-sm text-white/90">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/underwater">Underwater</Link></li>
              <li><Link href="/resources">Resources</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4 text-white">Contact</h3>
            <ul className="space-y-2 text-sm text-white/90">
              <li>Email: maramemad205@gmail.com</li>
              <li>Location: Cairo, Egypt</li>
            </ul>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-white/30 my-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/90">
          
          <p>
            © {new Date().getFullYear()} Aqua Resources. All rights reserved.
          </p>

          <div className="flex gap-4">
            <Link
              target="_blank"
              href="https://www.linkedin.com/in/maram-emad-a31913388?utm_source=share_via&utm_content=profile&utm_medium=member_android"
              className="hover:text-cyan-200 transition"
            >
              LinkedIn
            </Link>

            <Link
              target="_blank"
              href="https://github.com/MaramEmadMohamed"
              className="hover:text-cyan-200 transition"
            >
              GitHub
            </Link>
          </div>

        </div>

      </div>
    </footer>
  );
}