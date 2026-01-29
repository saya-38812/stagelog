"use client"

import { useState } from "react"

export default function AttributeButton({ label }: { label: string }) {
  const [active, setActive] = useState(false)

  return (
    <button
      onClick={() => setActive(!active)}
      className={`px-3 py-1 rounded-full text-xs border transition ${
        active
          ? "bg-black text-white border-black"
          : "bg-gray-50 text-gray-600 border-gray-200"
      }`}
    >
      {label}
    </button>
  )
}
