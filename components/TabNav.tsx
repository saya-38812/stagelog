"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export default function TabNav() {
  const path = usePathname()

  return (
    <nav
      className="
        fixed bottom-0 left-0 right-0
        bg-white border-t
        flex justify-around
        py-3
        text-sm
        z-50
      "
    >
      <Link
        href="/search"
        className={`flex flex-col items-center gap-1 ${
          path === "/search" ? "text-black font-bold" : "text-gray-400"
        }`}
      >
        
        <span>検索</span>
      </Link>

      <Link
        href="/mypage"
        className={`flex flex-col items-center gap-1 ${
          path === "/my" ? "text-black font-bold" : "text-gray-400"
        }`}
      >
        
        <span>マイページ</span>
      </Link>
    </nav>
  )
}
