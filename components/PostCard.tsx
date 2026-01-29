"use client"

import { toggleLike, hasLiked } from "@/lib/likes"
import { auth } from "@/lib/firebase"
import { googleLogin } from "@/lib/auth"
import { deletePost } from "@/lib/posts"
import { useEffect, useState } from "react"

export default function PostCard({
  id,
  liveId,
  text,
  likes,
  createdBy,
  createdAt,
}: {
  id: string
  liveId: string
  text: string
  likes: number
  createdBy: string
  createdAt: any
}) {
  const [liked, setLiked] = useState(false)

  // 🔥 初回に「自分が押してるか」確認
  useEffect(() => {
    async function loadLiked() {
      if (!auth.currentUser) return
      const result = await hasLiked(id, auth.currentUser.uid)
      setLiked(result)
    }

    loadLiked()
  }, [id])

  async function handleLike() {
    if (!auth.currentUser) {
      await googleLogin()
      return
    }

    await toggleLike(id, auth.currentUser.uid,liveId)
    setLiked(!liked)
  }

  async function handleDelete() {
    if (!confirm("投稿を削除しますか？")) return
    await deletePost(id, liveId)
  }

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm space-y-2">
      <div className="flex justify-between items-center">
      <p className="text-xs text-gray-400">
        {timeAgo(createdAt)}
      </p>


        {/* 🔥 削除ボタン（本人のみ） */}
        {auth.currentUser?.uid === createdBy && (
          <button
            onClick={handleDelete}
            className="text-xs text-red-400"
          >
            削除
          </button>
        )}
      </div>

      <p className="text-sm">{text}</p>

      {/* ❤️ Like */}
      <button
        onClick={handleLike}
        className={`text-sm mt-2 font-medium ${
          liked ? "text-red-500" : "text-gray-400"
        }`}
      >
        ❤ {likes}
      </button>
    </div>
  )
}

function timeAgo(createdAt: any) {
  if (!createdAt) return "..."

  const date = createdAt.toDate()
  const now = new Date()

  const diffSec = Math.floor((now.getTime() - date.getTime()) / 1000)

  if (diffSec < 60) return "たった今"
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}分前`
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}時間前`
  return `${Math.floor(diffSec / 86400)}日前`
}

