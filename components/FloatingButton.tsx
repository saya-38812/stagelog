"use client"

export default function FloatingButton() {
  return (
    <button
      onClick={() => alert("新しいライブスレッドを申請")}
      className="fixed bottom-20 right-6 w-14 h-14 rounded-full bg-black text-white text-3xl flex items-center justify-center shadow-lg"
    >
      +
    </button>
  )
}
