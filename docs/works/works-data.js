/*
 * Works ページの作品データ。
 * 作品を追加するときは、この配列に 1 件ずつ追記する。
 *
 * 項目
 *   id          : 英小文字とハイフン。ページ内で一意にする。
 *   category    : "dev-tool" | "web-demo" | "study-tool"（CATEGORIES のキー）
 *   title       : 作品名
 *   summary     : 用途の 1 行説明（カードに表示）
 *   overview    : 詳細の概要（段落の配列）
 *   tags        : 主要技術。カードには先頭 3 個まで表示する。
 *   tech        : 詳細に表示する使用技術（省略時は tags）
 *   image       : 画像のパス（任意）。未指定で architecture もなければプレースホルダー。
 *   imageAlt    : 画像の代替テキスト
 *   architecture: 構成図の帯（上から順）。{ role, name, note }
 *   links       : { github, demo }。確認済みの URL だけを入れる。
 *   verified    : true = 実物と照合済み / false = 仮データ（リンクは表示しない）
 *   status      : 詳細に表示する状態メモ（任意）
 */
window.WORKS_CATEGORIES = [
  { key: "all", label: "すべて" },
  { key: "dev-tool", label: "開発ツール" },
  { key: "web-demo", label: "Webデモ" },
  { key: "study-tool", label: "学習ツール" }
];

window.WORKS = [
  {
    id: "herdr-ssh-launcher",
    category: "dev-tool",
    title: "Herdr SSH Launcher",
    summary: "WindowsからWSL2のherdrセッションを一覧・再接続・新規作成するランチャー",
    overview: [
      "WindowsのGUIからデスクトップPCのWSL2にSSHで接続し、稼働中のherdrセッションへ戻ったり、検索ルート直下のプロジェクトで新しいセッションを始めたりできます。",
      "操作画面はWindowsで開き、herdr本体とAI CLIは接続先のWSL2で動きます。接続先と検索ルートの組み合わせは名前付きタブとして保存できます。"
    ],
    tags: ["C#", ".NET 8", "SSH"],
    tech: ["C# / WinForms", ".NET 8（net8.0-windows）", "Windows OpenSSH クライアント", "Windows Terminal", "Python 3（WSL側の処理）", "herdr CLI", "GitHub Actions（Windowsビルド・テスト）"],
    architecture: [
      { role: "画面", name: "Launcher · Windows", note: "WinFormsのGUI。セッション一覧、接続タブ、プロジェクト選択を扱い、対話操作は別のWindows Terminalで開く。" },
      { role: "接続", name: "OpenSSH", note: "既存のWindows OpenSSH設定とHost別名を使う。一覧取得は入力なしの非対話SSH、再接続は疑似端末付きSSH。" },
      { role: "実行", name: "herdr CLI · WSL2", note: "WSL2側でherdrとPythonの処理を実行し、セッションの一覧・開始・停止・削除を行う。" }
    ],
    links: {
      github: "https://github.com/m-miyawaki-m/herdr-ssh-launcher"
    },
    verified: true,
    status: "実機（Windows PCとWSL2をつないだ一連の動作）は検証待ち。"
  },
  {
    id: "flight-map",
    category: "web-demo",
    title: "フライトマップ",
    summary: "（仮）フライト経路を地図上に表示するWebデモ",
    overview: ["見本用の仮データです。作品の内容・技術・リンクは未確認のため掲載していません。"],
    tags: ["（仮）TypeScript", "（仮）地図API"],
    links: {},
    verified: false
  },
  {
    id: "study-material-pipeline",
    category: "study-tool",
    title: "教材整理パイプライン",
    summary: "（仮）学習教材を取り込み、ノートやカードに整理する仕組み",
    overview: ["見本用の仮データです。作品の内容・技術・リンクは未確認のため掲載していません。"],
    tags: ["（仮）Python", "（仮）Markdown"],
    links: {},
    verified: false
  },
  {
    id: "card-search",
    category: "study-tool",
    title: "カード検索",
    summary: "（仮）学習カードをキーワードで検索するツール",
    overview: ["見本用の仮データです。作品の内容・技術・リンクは未確認のため掲載していません。"],
    tags: ["（仮）JavaScript"],
    links: {},
    verified: false
  }
];
