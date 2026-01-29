"use client"

import { useState } from "react"
import { auth } from "@/lib/firebase"
import { googleLogin } from "@/lib/auth"
import { requestLiveThread } from "@/lib/lives"

export default function RequestPage() {
  const [artist, setArtist] = useState("")
  const [date, setDate] = useState("")

  async function handleSubmit() {
    if (!artist || !date) {
      alert("アーティスト名と日付は必須です")
      return
    }

    if (!auth.currentUser) {
      alert("申請するにはログインが必要です")
      await googleLogin()
      return
    }

    await requestLiveThread(artist, date, auth.currentUser.uid)

    alert("申請しました！（承認されると検索に表示されます）")

    setArtist("")
    setDate("")
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-xl font-bold">ライブスレッド申請</h1>

      <div className="space-y-3">
        <input
          value={artist}
          onChange={(e) => setArtist(e.target.value)}
          placeholder="アーティスト名"
          className="w-full border rounded-xl p-3"
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full border rounded-xl p-3"
        />

        <button
          onClick={handleSubmit}
          className="w-full bg-black text-white py-3 rounded-xl"
        >
          申請する
        </button>
      </div>
    </div>
  )
}
