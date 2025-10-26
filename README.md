# Markdown Heading Display Plugin for Obsidian

Obsidianで見出し記号（`#`, `##`, `###`など）を常に表示するプラグインです。

## 機能

- 見出し記号を常に表示することで、`###`と`####`などの違いを明確にします
- 視認性が向上し、Markdownの構造が一目で分かります
- ライブプレビューモードでも見出し記号が表示されます

## インストール方法

### 手動インストール

1. このリポジトリをクローンまたはダウンロード
2. `npm install`で依存関係をインストール
3. `npm run build`でビルド
4. `main.js`と`manifest.json`をObsidianのプラグインフォルダにコピー
   - パス: `<vault>/.obsidian/plugins/markdown-heading-display/`

## 開発

```bash
# 依存関係のインストール
npm install

# 開発モード（ファイル変更を監視）
npm run dev

# プロダクションビルド
npm run build
```

## 使い方

1. プラグインを有効化
2. Markdownファイルを開くと、自動的に見出し記号が表示されます

## 例

```markdown
# 見出し1
## 見出し2
### 見出し3
#### 見出し4
```

上記のように記述すると、`#`, `##`, `###`, `####`の記号がそのまま表示され、見出しのレベルが明確に分かります。

## ライセンス

MIT

## サポート

問題や機能リクエストがある場合は、GitHubのIssuesでお知らせください。
