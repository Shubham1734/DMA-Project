"use client";

import Dashboard from "./dashboard.js"
import Link from "next/link.js";
export default function Navbar() {
  return (
    <nav className="w-full bg-[#C46A00] shadow-md">
      <div className="container mx-auto flex items-center justify-between py-4 px-6">
        <h1 className="text-white text-xl font-semibold">
          Coforge Dashboard
        </h1>

        {/* Menu Links */}
        <div className="flex gap-6">
          {/* <Link href="/" className="text-white hover:text-black transition">
            Home
          </Link> */}
          <Link href="/demands" className="text-white hover:text-black transition">
            Demands
          </Link>
          <Link href="/profiles" className="text-white hover:text-black transition">
            Profiles
          </Link>
          <Link href="/reports" className="text-white hover:text-black transition">
            Reports
          </Link>
          <Link href="/logout" className="text-white hover:text-black transition">
            Log Out
          </Link>
        </div>
        
      </div>
    </nav>
  );
}
