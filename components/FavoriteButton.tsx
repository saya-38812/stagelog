"use client"

import { useState } from "react"

export default function FavoriteButton({
  fav,
  onToggle,
}: {
  fav: boolean
  onToggle: () => Promise<void>
}) {
  const [loading, setLoading] = useState(false)

  async function handleClick() {
    if (loading) return
    setLoading(true)
    await onToggle()
    setLoading(false)
  }

  return (
    <button
      onClick={handleClick}
      disabled={loading}
      className={`px-3 py-1 rounded-full text-sm font-medium transition ${
        fav
          ? "bg-yellow-100 text-yellow-700"
          : "bg-gray-100 text-gray-500"
      } disabled:opacity-50`}
    >
      {fav ? "★ 保存済み" : "☆ お気に入り"}
    </button>
  )
}
