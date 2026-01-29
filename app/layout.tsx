// 共通レイアウト

import "./globals.css"
import TabNav from "@/components/TabNav"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <body className="bg-gray-50">
        {/* Header */}
        <header className="sticky top-0 bg-white border-b p-4 z-40">
          <h1 className="text-lg font-bold">StageLog</h1>
          <p className="text-xs text-gray-500">
            ライブの感想を残す
          </p>
        </header>

        {/* Page Content */}
        <main className="max-w-xl mx-auto p-4 pb-28">
          {children}
        </main>

        {/* Bottom Tabs */}
        <TabNav />
      </body>
    </html>
  )
}

