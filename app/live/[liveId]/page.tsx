"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"

import AttributeButton from "@/components/AttributeButton"
import PostCard from "@/components/PostCard"

import { createPost, getPosts, subscribePosts } from "@/lib/posts"
import { auth } from "@/lib/firebase"
import { googleLogin } from "@/lib/auth"
import { addFavorite, removeFavorite, isFavorite } from "@/lib/favorites"
import FavoriteButton from "@/components/FavoriteButton"
import { getLive } from "@/lib/lives"




export default function LiveThreadPage() {
  const params = useParams()
  const liveId = params.liveId as string

  const [text, setText] = useState("")
  const [selectedAttributes, setSelectedAttributes] = useState<string[]>([])
  const [loading, setLoading] = useState(false)

  const [posts, setPosts] = useState<any[]>([])
  const [fav, setFav] = useState(false)
  const [live, setLive] = useState<any>(null)


useEffect(() => {
  if (!auth.currentUser) return
  isFavorite(auth.currentUser.uid, liveId).then(setFav)
}, [liveId])

useEffect(() => {
  async function loadLive() {
    const data = await getLive(liveId)
    setLive(data)
  }

  loadLive()
}, [liveId])



  /* 🔥 投稿一覧を読み込む */
  async function loadPosts() {
    const data = await getPosts(liveId)
    setPosts(data)
  }

  useEffect(() => {
    loadPosts()
  }, [liveId])
  useEffect(() => {
    const unsub = subscribePosts(liveId, setPosts)
    return () => unsub()
  }, [liveId])
  
  /* ⭐ お気に入り切り替え */
async function toggleFavorite() {
  if (!auth.currentUser) {
    alert("お気に入りするにはログインが必要です")
    await googleLogin()
    return
  }

  if (fav) {
    await removeFavorite(auth.currentUser.uid, liveId)
    setFav(false)
  } else {
    await addFavorite(auth.currentUser.uid, liveId)
    setFav(true)
  }
}



  /* 投稿処理 */
  async function handlePost() {
    if (!text.trim()) {
      alert("本文を入力してください")
      return
    }

    if (!auth.currentUser) {
      alert("投稿するにはログインが必要です")
      await googleLogin()
      return
    }

    setLoading(true)

    try {
      await createPost(
        liveId,
        text,
        selectedAttributes,
        auth.currentUser.uid
      )

      setText("")
      setSelectedAttributes([])

      // 🔥 投稿後に再取得して即反映
      await loadPosts()
    } catch (err) {
      console.error(err)
      alert("投稿に失敗しました")
    }

    setLoading(false)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
  <div>
    {/* アーティスト名 */}
    <h1 className="text-xl font-bold">
      {live?.artist || "Loading..."}
    </h1>

    {/* ツアー名（あれば表示） */}
    {live?.tourName && (
      <p className="text-sm font-medium text-gray-700">
        {live.tourName}
      </p>
    )}

    {/* 会場 + 日付 */}
    <p className="text-sm text-gray-500">
      {live?.venue || "会場未設定"} · {live?.date}
    </p>
  </div>

  {/* ⭐ Favorite */}
  <FavoriteButton fav={fav} onToggle={toggleFavorite} />
</div>




      {/* 投稿フォーム */}
      <div className="bg-white rounded-2xl p-4 shadow-sm space-y-3">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={500}
          placeholder="ライブの感想を書く..."
          className="w-full resize-none outline-none text-sm"
          rows={4}
        />

        <p className="text-xs text-gray-400 text-right">
          {text.length} / 500
        </p>


        <button
          onClick={handlePost}
          disabled={loading}
          className="w-full bg-black text-white py-2 rounded-xl disabled:opacity-50"
        >
          {loading ? "投稿中..." : "投稿する"}
        </button>
      </div>

      {/* 投稿一覧 */}
      <div className="space-y-3">
        {posts.length === 0 && (
          <p className="text-sm text-gray-400">
            まだ投稿がありません。
          </p>
        )}

        {posts.map((p) => (
          <PostCard
            key={p.id}
            id={p.id}
            liveId={liveId}
            text={p.text}
            likes={p.likes || 0}
            createdBy={p.createdBy}
            createdAt={p.createdAt} 
          />
        ))}

      </div>
    </div>
  )
}
