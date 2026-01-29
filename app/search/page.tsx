"use client"

import { useEffect, useState } from "react"
import { getApprovedLives } from "@/lib/lives"
import LiveCard from "@/components/LiveCard"
import Link from "next/link"

export default function SearchPage() {
  const [lives, setLives] = useState<any[]>([])

  useEffect(() => {
    getApprovedLives().then(setLives)
  }, [])

  return (
    <div className="space-y-6 relative">
      <h2 className="font-bold text-lg">New Lives</h2>

      <div className="space-y-3">
        {lives.map((live) => (
          <LiveCard
            key={live.id}
            id={live.id}
            date={live.date}
            artist={live.artist}
            venue={live.venue}
            tourName={live.tourName || ""}
            posts={live.postsCount || 0}
            likes={live.likesCount || 0}
          />
        ))}
      </div>

      {/* ＋申請ボタン */}
      <Link
        href="/request"
        className="fixed bottom-20 right-6 w-14 h-14 rounded-full bg-black text-white flex items-center justify-center text-3xl shadow-lg"
      >
        +
      </Link>
    </div>
  )
}
