"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-green-900 text-white px-6 py-4 flex justify-between items-center shadow-lg">
      <h1 className="text-2xl font-bold">Pakistan Beauty</h1>
      <div className="space-x-6">
        <Link href="/" className="hover:text-yellow-300">Home</Link>
        <Link href="/mountains" className="hover:text-yellow-300">Mountains</Link>
        <Link href="/lakes" className="hover:text-yellow-300">Lakes</Link>
      </div>
    </nav>
  );
}
