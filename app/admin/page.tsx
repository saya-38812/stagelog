"use client"

import { useEffect, useState } from "react"
import { getPendingLives, approveLive } from "@/lib/admin"
import { auth } from "@/lib/firebase"

const ADMIN_UID = "XyONnpy6lLXyPai1yttKKqRvpMI2"


export default function AdminPage() {
  const [lives, setLives] = useState<any[]>([])

  useEffect(() => {
    load()
  }, [])
  
  useEffect(() => {
    if (!auth.currentUser) return
  
    if (auth.currentUser.uid !== ADMIN_UID) {
      alert("管理者のみアクセス可能です")
      window.location.href = "/search"
    }
  }, [])
  

  async function load() {
    const data = await getPendingLives()
    setLives(data)
  }

  async function handleApprove(id: string) {
    const venue = prompt("会場を入力してください") || ""
    const tourName = prompt("ツアー名（任意）") || ""

    await approveLive(id, venue, tourName)
    alert("承認しました")

    load()
  }

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-xl font-bold">Admin承認画面</h1>

      {lives.length === 0 && (
        <p className="text-gray-500">承認待ちはありません</p>
      )}

      {lives.map((live) => (
        <div
          key={live.id}
          className="bg-white p-4 rounded-xl shadow-sm flex justify-between"
        >
          <div>
            <p className="font-bold">{live.artist}</p>
            <p className="text-sm text-gray-500">{live.date}</p>
          </div>

          <button
            onClick={() => handleApprove(live.id)}
            className="bg-black text-white px-4 py-2 rounded-lg text-sm"
          >
            承認する
          </button>
        </div>
      ))}
    </div>
  )
}
