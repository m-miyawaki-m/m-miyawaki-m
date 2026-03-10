# リポジトリ命名ルール

## 命名規則

```
[分野]-[目的]
```

- **分野**: リポジトリの種類を示すプレフィックス
- **目的**: 具体的な内容（ハイフン区切り、英語小文字）

## 分野プレフィックス一覧

| プレフィックス | 用途 | 例 |
|---|---|---|
| `study-` | 学習・資格・知識系 | `study-ipa-test`, `study-english-it` |
| `tool-` | 開発ツール・ユーティリティ | `tool-mybatis-sql-extractor` |
| `app-` | アプリケーション | `app-attendance-tracker` |
| `template-` | テンプレート・ボイラープレート | `template-claude-project` |

## 現在のリポジトリ一覧

| リポジトリ | 説明 |
|---|---|
| `m-miyawaki-m` | プロフィール |
| `study-ipa-test` | IPA試験対策 |
| `study-english-it` | IT英語学習 |
| `study-ai-knowledge` | AI知識ノート |
| `study-engineer-writing` | エンジニアライティング |
| `study-atcoder` | AtCoder |
| `tool-understand-java-api` | Understand Java APIドキュメント |
| `tool-mybatis-sql-extractor` | MyBatis SQL抽出ツール |
| `template-claude-project` | Claude Codeテンプレート |

## ルール

1. **新規作成時は必ずプレフィックスを付ける**
2. **一時的な試作リポジトリは作らない** — 既存リポのブランチで試す
3. **目的が重複するリポジトリは統合を検討する**
4. **不要になったリポジトリは速やかに削除する**
