# 日本語コミットメッセージ生成

Git のステージ済み差分から、短い日本語のコミットメッセージを生成する VS Code 拡張機能です。Codex CLI または Claude Code を使います。

## 必要なもの

- VS Code 1.90 以降、Git
- 利用する [Codex CLI](https://developers.openai.com/codex/cli/) または [Claude Code](https://code.claude.com/docs/en/overview) のインストールと認証

CLI が VS Code の実行環境の PATH に含まれていない場合は、後述の設定に実行ファイルの絶対パスを指定してください。Remote SSH やコンテナで使用する場合は、そのリモート側に CLI と認証が必要です。

## 使い方

1. ソース管理画面でコミットしたい変更をステージします。
2. 画面下部のステータスバーにある「コミット文生成」を押します。コマンドパレットの「日本語のコミットメッセージを生成」からも実行できます。
3. 入力欄に生成されたメッセージを確認・必要に応じて編集し、VS Code 標準の「コミット」ボタンを押します。

複数のリポジトリがある場合は対象を選択します。生成に成功すると入力欄の既存の内容は置き換わります。ステージ済みの差分は CLI が利用する AI サービスに送信されます。

## 設定

ステータスバーの「コミット文生成」の隣にある歯車を押すか、ソース管理のリポジトリ名の右にある「…」から「日本語コミットメッセージ生成: 設定を開く」を選択してください。拡張機能画面で「日本語コミットメッセージ生成」を開き、歯車から「拡張機能の設定」を選ぶこともできます。コマンドパレットから同じ「設定を開く」コマンドも使えます。モデルと effort が空の場合は、それぞれの CLI の設定を使います。対応するモデル名や effort は CLI とモデルにより異なります。

| 設定 | 内容 | 初期値 |
| --- | --- | --- |
| `aiCommitMessage.provider` | `codex` または `claude` | `codex` |
| `aiCommitMessage.codex.path` | Codex の実行ファイル名または絶対パス | `codex` |
| `aiCommitMessage.codex.model` | Codex のモデル名 | CLI の設定 |
| `aiCommitMessage.codex.effort` | Codex の推論 effort | CLI の設定 |
| `aiCommitMessage.claude.path` | Claude Code の実行ファイル名または絶対パス | `claude` |
| `aiCommitMessage.claude.model` | Claude のモデル名またはエイリアス | CLI の設定 |
| `aiCommitMessage.claude.effort` | Claude の effort | CLI の設定 |
| `aiCommitMessage.maxDiffCharacters` | 送信する差分の最大文字数。超過分は切り詰めます | `30000` |

Codex は `codex exec` の読み取り専用モード、Claude Code は `claude --print` のツール無効モードで実行し、差分は標準入力から渡します。

## 開発

```sh
npm ci
npm run check
npm run package
```

VS Code でこのフォルダーを開き、F5 で拡張機能開発ホストを起動できます。パッケージは `npm run package` で生成し、VS Code の「VSIX からのインストール」で導入できます。
