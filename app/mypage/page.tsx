"use client"

import { useEffect, useState } from "react"
import { onAuthStateChanged } from "firebase/auth"
import { auth, db } from "@/lib/firebase"

import { getFavorites } from "@/lib/favorites"
import { getDoc, doc } from "firebase/firestore"

import LiveCard from "@/components/LiveCard"

export default function MyPage() {
  const [user, setUser] = useState<any>(null)
  const [lives, setLives] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  // ✅ Authのロードを待つ
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u)
      setLoading(false)
    })

    return () => unsub()
  }, [])

  // ✅ userが確定してから favorites取得
  useEffect(() => {
    async function load() {
      if (!user) return

      const favs = await getFavorites(user.uid)

      const liveDocs = await Promise.all(
        favs.map(async (f: any) => {
          const snap = await getDoc(doc(db, "lives", f.liveId))
          return { id: snap.id, ...snap.data() }
        })
      )

      setLives(liveDocs)
    }

    load()
  }, [user])

  // ローディング表示
  if (loading) {
    return <p className="p-6 text-gray-400">読み込み中...</p>
  }

  // 未ログイン
  if (!user) {
    return (
      <p className="p-6 text-gray-400">
        お気に入りを見るにはログインしてください
      </p>
    )
  }

  return (
    <div className="space-y-6">
      <h1 className="text-lg font-bold">お気に入りライブ</h1>

      {lives.length === 0 && (
        <p className="text-sm text-gray-400">
          まだお気に入りがありません。
        </p>
      )}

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
    </div>
  )
}
