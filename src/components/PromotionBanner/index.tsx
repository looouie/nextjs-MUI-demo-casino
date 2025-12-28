"use client";

import { useAuthStore } from "@/store/useAuthStore";
import Image from "next/image";
import Link from "next/link";

export default function PromotionBanner() {
  const isLoggedIn = useAuthStore((s) => s.isLoggedIn);

  return (
    <div
      className="w-full bg-gradient-to-r 
from-[#5a189a] via-[#7b2cbf] to-[#9d4edd]
 rounded-xl p-6 mb-8 shadow-lg text-white flex flex-col md:flex-row items-center justify-between gap-2 md:4"
    >
      <div className="flex flex-col md:flex-row items-center gap-2 md:gap-10">
        <Image
          src="/images/promotion/slot.png"
          width={300}
          height={300}
          alt="slot"
        />
        <div className="text-center md:text-left">
          <h2 className="text-2xl md:text-4xl font-semibold tracking-wide mb-2">
            Weekly Slot Promotion
          </h2>
          <p className="text-lg text-white/70">Spin more, win bigger</p>
        </div>
      </div>
      {!isLoggedIn && (
        <Link href="/login">
          <button className="mt-4 md:mt-0 px-6 py-3 bg-white text-gray-600 font-bold rounded-lg shadow-lg hover:scale-105 transition-transform">
            Play Now
          </button>
        </Link>
      )}
    </div>
  );
}
