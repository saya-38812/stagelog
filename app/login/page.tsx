"use client"

import { googleLogin } from "@/lib/auth"

export default function LoginPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">StageLog</h1>

      <button
        onClick={googleLogin}
        className="w-full bg-black text-white py-3 rounded-xl"
      >
        Googleでログイン
      </button>
    </div>
  )
}
