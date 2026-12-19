-- Seed data matching Slides 5 & 6 of Task Share Application(仮)
-- Run locally: npx wrangler d1 execute task-share-db --local --file=./db/seed.sql

INSERT OR REPLACE INTO members (id, name, role, tag, is_current_user) VALUES
  ('a', 'Aさん（先輩）', 'senior', '@A', 0),
  ('b', 'Bさん（先輩）', 'senior', '@B', 0),
  ('c', 'Cさん（同僚）', 'peer', '@C', 0),
  ('me', 'あなた', 'self', '@自', 1);

INSERT OR REPLACE INTO process_matrix
  (process_code, process_name, sort_order, official_rule, person_a_method, person_b_method, my_confirmed_rule, gap_point)
VALUES
  ('前', 'データ受領', 1, '必須項目：取引先コード・金額・対象月', '空欄があっても一旦取り込んで後で聞く', '受領時点で全項目埋まっていないと差し戻し', '受領直後に必須3項目を確認し不足は即チャット確認', 'Aさん通りに進めるとBさんチェック時に怒られる'),
  ('中', '加工・集計', 2, '数値は半角・税込金額で統一', '自分用メモ列を右端に追加して作業', '余計な列やメモが残っているとNG', '作業用シートで加工後、提出時は指定列のみ残す', '途中経過の見た目（余白・列）にBさんは厳しい'),
  ('シ', 'システム取込', 3, 'CSV(UTF-8) / ファイル名規則あり', 'ファイル名は「請求データ_最新」で上書き', '「YYYYMMDD_部署名_請求」形式が必須', '必ず日付プレフィックス付きで保存してから取込', '上書き方式は履歴が追えず他責トラブルの元になる'),
  ('請', '請求書発行', 4, '支払サイト・振込先口座の一致確認', '前回コピーで金額だけ書き換え', '口座変更有無の履歴チェック印が必要', '前回コピー後、口座欄と支払期日を必ず指差し確認', '金額さえ合っていればOKという油断が最も危険'),
  ('本', '本社提出', 5, '毎月25日 15:00締切 / 指定フォルダ格納', '完了報告なしでフォルダに入れるだけ', '格納後にチャットで件数・合計金額を報告', '格納後、定型文で件数と合計金額を即報告', '報告義務なし文化でも本社提出だけは証跡を残す');

INSERT OR REPLACE INTO weekly_alerts (id, member_id, week_start, mon, tue, wed, thu, fri, monthly_total, tacit_count) VALUES
  (1, 'a', '2026-12-14', 2, 1, 2, 1, 2, 22, 9),
  (2, 'b', '2026-12-14', 3, 2, 2, 1, 3, 31, 7),
  (3, 'c', '2026-12-14', 0, 1, 0, 1, 0, 6, 1),
  (4, 'me', '2026-12-14', 0, 0, 0, 0, 0, 0, 0);
