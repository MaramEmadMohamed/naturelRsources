"use client"

import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-linear-to-br from-blue-600 via-blue-500 to-blue-400 text-white backdrop-blur-xl border-t mt-20">
      <div className="container mx-auto px-6 py-12">
        
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* 🔷 Brand */}
          <div>
            <h2 className="text-xl font-semibold bg-linear-to-r from-blue-300 to-cyan-600 bg-clip-text text-transparent">
              Aqua Resources
            </h2>
            <p className=" mt-4 text-sm leading-relaxed">
              Innovative water solutions for a sustainable future. 
              We provide smart technologies for resource management.
            </p>
          </div>

          {/* 🔷 Links */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-4">Company</h3>
            <ul className="space-y-2 ">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/underwater">Underwater</Link></li>
              <li><Link href="/resources">Resources</Link></li>
            </ul>
          </div>

          {/* 🔷 Contact (NEW) */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-4">Contact</h3>
            <ul className="space-y-2  text-sm">
              <li>Email: maramemad205@gmail.com</li>
              
              <li>Location: Cairo, Egypt</li>
            </ul>
          </div>

          {/* 🔷 Newsletter */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-4">Stay Updated</h3>
            <p className=" text-sm mb-4">
              Subscribe to get the latest updates.
            </p>

            <div className="flex items-center gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="w-full px-3 py-2 rounded-lg border bg-white/70 backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
              <button className="px-4 py-2 rounded-lg bg-linear-to-r from-blue-500 to-cyan-400 text-white">
                Join
              </button>
            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t my-8"></div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm ">
          <p>© {new Date().getFullYear()} Aqua Resources. All rights reserved.</p>

          <div className="flex gap-4">
            <Link target="_blank" href="https://www.linkedin.com/in/maram-emad-a31913388?utm_source=share_via&utm_content=profile&utm_medium=member_android" className="hover:text-blue-600">LinkedIn</Link>
            <Link target="_blank" href="https://github.com/MaramEmadMohamed" className="hover:text-blue-600">GitHub</Link>
          </div>
        </div>

      </div>
    </footer>
  )
}