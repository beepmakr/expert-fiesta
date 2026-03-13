"use client";

import Link from "next/link";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-white">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-6 text-black">
          Visit Page
        </h1>

        <Link
          href="/cheap-discord-boosts-nitro-360126"
          className="px-8 py-4 bg-black text-white rounded-lg font-semibold hover:bg-gray-800 transition"
        >
          Go to Page
        </Link>
      </div>
    </section>
  );
}