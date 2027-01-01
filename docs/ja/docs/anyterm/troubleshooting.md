---
title: "AnyTerm トラブルシューティング | SSH、保管庫、デスクトップ、MCP"
description: "SSH タイムアウト、macOS のローカルネットワーク制限、HOST_KEY_CHANGED エラー、保管庫ロック、SFTP の接続先不一致、tmux 復帰、MCP ブリッジの問題を切り分けます。"
outline: [2, 3]
---

# トラブルシューティング

リモート作業が失敗したときは、最後に成功した段階から順に切り分けます。ネットワーク到達性、ホスト鍵の検証、アカウント認証、保管庫のロック解除、シェル統合、MCP 権限では、それぞれ異なる形でエラーが現れます。

<DocsFigure src="/anyterm/hosts-en.webp" alt="SSH、RDP、VNC の接続を表示した保存済みホストカード" caption="深い層を調べる前に、対象ホストのアドレス、アカウント、環境バッジ、接続経路をまず確認してください。" :width="2480" :height="1500" eager />

## 接続と認証のエラー

| 症状 | 主な原因 | 確認事項と対処法 |
| --- | --- | --- |
| **接続タイムアウト / No route to host** | アドレスまたはポートの誤り、VPN や踏み台ホストの未設定、または macOS のローカルネットワーク権限による LAN 通信ブロック。 | ホスト名、ポート（SSH `22`、RDP `3389`、VNC `5900`）、VPN や踏み台ホストを確認します。macOS 15 以降では **システム設定 → プライバシーとセキュリティ → ローカルネットワーク** で AnyTerm が許可されているか確認してください。 |
| **`HOST_KEY_CHANGED` による接続拒否** | サーバーの再構築、ホスト鍵のローテーション、または通信の割り込み。 | まず接続を中止し、信頼できる別経路でサーバー管理者に新しいフィンガープリントを確認します。正当な変更と確認できた場合のみ、AnyTerm のデータディレクトリ内の `known_hosts` から該当ホストの古いエントリを削除して再接続してください。 |
| **認証失敗（Authentication failed）** | ユーザー名の誤り、**Keychain** の紐付け違い、鍵パスフレーズの誤り、または OTP・チャレンジ応答の不足。 | 接続設定のユーザー名を確認します。暗号化された秘密鍵のパスフレーズとリモートアカウントのログインパスワードを区別してください。踏み台経由の場合は、踏み台と最終ターゲットを個別に接続テストします。 |
| **保管庫がロックされた / キーチェーン自動解除に失敗** | OS キーチェーンが自動アクセスを拒否した、または **Hardened** モードの無操作ロックが作動した。 | **Settings → Credential vault** を開き、システム解除の再試行またはマスターパスワードの入力を行います。同じ端末でマスターパスワードを忘れた場合は、`vault.snap` と `vault.meta.json` が残っている状態で一致する `.txt` ファイルを使い **Use Recovery Key** を実行します。 |

::: info データディレクトリと `known_hosts` の場所
AnyTerm は `known_hosts`、`anyterm.db`、`vault.snap`、`vault.meta.json` を次の場所へ保存します。
- macOS: `~/Library/Application Support/club.geekfun.anyterm/`
- Windows: `%APPDATA%\club.geekfun.anyterm\`
- Linux: `~/.local/share/club.geekfun.anyterm/`
:::

## ターミナル、SFTP、リモートデスクトップの問題

| 症状 | 主な原因 | 確認事項と対処法 |
| --- | --- | --- |
| **Session activity の Commands 一覧が空になる** | リモートシェルが OSC 7/133/633 マーカーを出力していない、またはフルスクリーンアプリやマルチプレクサーが抑制している。 | **Session activity → Settings** を開き、**Automatic** から **Bash 4.4+**、**Zsh**、**Fish**、または **PowerShell 7+** に切り替えて新しい通常の SSH タブを開き直します。一時的なノンログインフックで `.bash_profile` / `.zprofile` の設定が読み込まれない場合は **Automatic** に戻してください。 |
| **Files に別のディレクトリが表示される、または保存時に警告が出る** | ターミナル内で入れ子の `ssh`、`sudo -i`、`docker exec` へ入った一方で、SFTP は外側の SSH ホストにとどまっている。 | 書き込む前に **Files** のヘッダーを確認してください。入れ子シェル越しに SFTP を流用せず、経由先マシンには SSH 踏み台経路を設定した専用ホストを作成します。 |
| **切断後にターミナルタブの内容が消えた** | 通信切断で通常のシェルが終了した、またはサーバーが再起動した。 | **Session activity → tmux** を開き、**Refresh** を押して稼働中の tmux セッションへ再アタッチします。**Restore and connect** はタブ配置のみを復元し、通常のシェルはコマンドを再実行せずに新規起動します。 |
| **RDP・VNC が証明書ピンで拒否された、または一時停止した** | 計画的なサーバー証明書の更新、共有 SSH 経路の切断、または物理コンソールへの現地サインイン。 | 計画的な更新なら新しい SHA-256 フィンガープリントを別経路で検証し、**Certificates** から古いピンを削除して再接続します。現地コンソールからの操作引き継ぎが起きた場合は、現地ユーザーと調整してから再接続してください。 |
| **罫線文字、日本語・CJK、絵文字の幅が崩れる** | パッチ済みフォントが未設定、または古いリモートプログラムが従来の文字幅を前提としている。 | **Settings → Terminal settings** でパッチ済み Nerd Font や Powerline 対応の等幅フォントを選ぶか、Unicode 15 書記素クラスターからクラスターなしの Unicode 15 または Unicode 6 に切り替えて新しいペインを開きます。 |

## AI アシスタントと MCP ブリッジの問題

| 症状 | 主な原因 | 確認事項と対処法 |
| --- | --- | --- |
| **MCP クライアントが AnyTerm に接続できない** | AnyTerm デスクトップアプリが閉じている、ブリッジが無効、または `mcp-serve` の実行パスが誤っている。 | AnyTerm を起動したままにし、**Agents → Client access** が有効であること、`command` が実際のインストール済み実行ファイルを指し、引数が `["mcp-serve"]` のみであることを確認してください。 |
| **エージェントのリクエストが拒否または無視される** | ホスト権限の未付与、タブ未共有、**Command safety** によるブロック、または **Revoke all access** が有効。 | **Agents → Activity** でイベントタイムラインを確認します。ホスト機能の許可、対象タブの共有、保管庫のロック解除状態、グローバル停止がオフであることを確かめてください。 |
| **タスクが `Outcome unknown` と表示される** | リモートコマンドの完了状態を確認できないまま SSH チャネルが切断された、またはキャンセルが実行された。 | 状態を変更するコマンドを再実行する前に、リモート側のプロセス、ログ、ファイル状態を手動で確認してください。 |

## 不具合を安全に報告する

問題が解決しない場合は、[GitHub Issues](https://github.com/geek-fun/AnyTerm/issues) に以下の情報を添えて報告してください。
- AnyTerm のバージョン（**Settings → About** で確認）と OS
- 接続経路の種類（直接 SSH、踏み台ホスト、ローカルシェル / WSL、RDP・VNC の直接またはトンネル接続、MCP）
- 期待と異なる動作が起きた正確な手順と、機密情報を除いたエラーメッセージ

投稿前に、パスワード、秘密鍵、復旧キー、API トークン、実際の内部ホスト名や IP アドレス、未加工のターミナルログは必ず取り除いてください。

## 次のステップ

<DocsCardGrid :cols="2">
  <DocsCard
    title="初めての SSH 接続"
    description="ホストの作成、認証方式の選択、フィンガープリント検証の基本手順を振り返ります。"
    href="/ja/docs/anyterm/first-ssh-connection"
    icon="terminal"
  />
  <DocsCard
    title="認証情報の保管庫"
    description="Standard と Hardened の解除ルール、復旧キーの検証、ローカル保存ファイルを確認します。"
    href="/ja/docs/anyterm/credential-vault"
    icon="shield"
  />
</DocsCardGrid>
