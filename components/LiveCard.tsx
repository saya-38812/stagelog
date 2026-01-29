import Link from "next/link"

export default function LiveCard({
  id,
  date,
  artist,
  venue,
  tourName,
  posts,
  likes,
}: {
  id: string
  date: string
  artist: string
  venue: string
  tourName: string
  posts: number
  likes: string
}) {
  return (
    <Link
      href={`/live/${id}`}
      className="block bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition"
    >
      {/* 日付 */}
  <p className="text-xs text-gray-400 mt-1">{date}</p>

{/* アーティスト */}
<p className="text-base font-bold mt-1">{artist}</p>

{/* 会場 */}
<p className="text-sm text-gray-600 mt-1">{venue}</p>

{/* ツアー名（補足なので薄く） */}
{tourName && (
  <p className="text-xs text-gray-400 mt-1">
    {tourName}
  </p>
)}

{/* 投稿数・いいね */}
<div className="flex gap-4 text-xs text-gray-400 mt-2">
  <span>💬 {posts}件</span>
  <span>❤️ {likes}</span>
</div>
    </Link>
  )
}
