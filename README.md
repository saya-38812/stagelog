# stagelog

## プロジェクト概要

StageLogは、ライブイベントのスレッド管理と投稿機能を提供するNext.jsアプリケーションです。

## セットアップ

1. 依存関係のインストール
```bash
npm install
```

2. 開発サーバーの起動
```bash
npm run dev
```

3. ブラウザで [http://localhost:3000](http://localhost:3000) を開く

## プロジェクト構造

- `app/` - Next.js App Routerのページとレイアウト
- `components/` - 再利用可能なReactコンポーネント
- `lib/` - Firebase設定やAPI関数
- `styles/` - グローバルスタイル

## 使用方法

- `/search` - 検索一覧ページ
- `/live/[liveId]` - スレッド詳細ページ
- `/my` - お気に入り一覧ページ
- `/admin` - pending承認画面

