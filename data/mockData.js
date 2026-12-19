export const PROCESS_OPTIONS = [
  { code: "前", label: "[前] データ受領", short: "データ受領" },
  { code: "中", label: "[中] 加工・集計", short: "加工・集計" },
  { code: "シ", label: "[シ] システム取込", short: "システム取込" },
  { code: "請", label: "[請] 請求書発行", short: "請求書発行" },
  { code: "本", label: "[本] 本社提出", short: "本社提出" },
];

export const BASE_TAG_OPTIONS = [
  { value: "@ル", label: "@ル（公式基準）" },
  { value: "@A", label: "@A（Aさん流）" },
  { value: "@B", label: "@B（Bさん流）" },
  { value: "@自", label: "@自（自分ルール）" },
];

export const TIME_SLOTS = [
  "10:00〜10:30",
  "10:30〜11:00",
  "11:00〜11:30",
  "11:30〜12:00",
  "13:00〜13:30",
  "13:30〜14:00",
  "14:00〜14:30",
  "14:30〜15:00",
];

export const INITIAL_MATRIX = [
  {
    code: "前",
    name: "データ受領",
    official: "必須項目：取引先コード・金額・対象月",
    personA: "空欄があっても一旦取り込んで後で聞く",
    personB: "受領時点で全項目埋まっていないと差し戻し",
    myRule: "受領直後に必須3項目を確認し不足は即チャット確認",
    gap: "Aさん通りに進めるとBさんチェック時に怒られる",
    confirmed: true,
    helpful: 3,
  },
  {
    code: "中",
    name: "加工・集計",
    official: "数値は半角・税込金額で統一",
    personA: "自分用メモ列を右端に追加して作業",
    personB: "余計な列やメモが残っているとNG",
    myRule: "作業用シートで加工後、提出時は指定列のみ残す",
    gap: "途中経過の見た目（余白・列）にBさんは厳しい",
    confirmed: true,
    helpful: 5,
  },
  {
    code: "シ",
    name: "システム取込",
    official: "CSV(UTF-8) / ファイル名規則あり",
    personA: "ファイル名は「請求データ_最新」で上書き",
    personB: "「YYYYMMDD_部署名_請求」形式が必須",
    myRule: "必ず日付プレフィックス付きで保存してから取込",
    gap: "上書き方式は履歴が追えず他責トラブルの元になる",
    confirmed: true,
    helpful: 4,
  },
  {
    code: "請",
    name: "請求書発行",
    official: "支払サイト・振込先口座の一致確認",
    personA: "前回コピーで金額だけ書き換え",
    personB: "口座変更有無の履歴チェック印が必要",
    myRule: "前回コピー後、口座欄と支払期日を必ず指差し確認",
    gap: "金額さえ合っていればOKという油断が最も危険",
    confirmed: true,
    helpful: 2,
  },
  {
    code: "本",
    name: "本社提出",
    official: "毎月25日 15:00締切 / 指定フォルダ格納",
    personA: "完了報告なしでフォルダに入れるだけ",
    personB: "格納後にチャットで件数・合計金額を報告",
    myRule: "格納後、定型文で件数と合計金額を即報告",
    gap: "報告義務なし文化でも本社提出だけは証跡を残す",
    confirmed: true,
    helpful: 6,
  },
];

export const INITIAL_RECORDS = [
  {
    id: 1,
    processCode: "シ",
    baseTag: "@B",
    status: "pending",
    fact: "ファイル名に日付がないとBさんから差し戻しになる",
    thought:
      "Aさんは不要と言うが、後から検索するなら日付入りが合理的。次は最初から日付を入れる。",
    helpful: 4,
    createdAt: "13:45",
  },
];

export const INITIAL_MEMBERS = [
  {
    id: "b",
    name: "Bさん（先輩）",
    status: "locked",
    todayMiss: 3,
    weeklyAlerts: 11,
    monthlyAlerts: 31,
    dailyDays: [3, 2, 2, 1, 3],
    tacitCount: 7,
    slots: [
      { type: "tacit", text: "[前] 差し戻し対応", sub: "基準:全項目必須" },
      { type: "alert", text: "未入力アラート", sub: "公開済" },
      { type: "official", text: "[中] 列削除チェック", sub: "公式基準" },
      { type: "alert", text: "未入力アラート", sub: "公開済" },
      { type: "tacit", text: "[シ] ファイル名修正", sub: "基準:YYYYMMDD" },
      { type: "official", text: "[請] 口座履歴確認", sub: "公式基準" },
      { type: "alert", text: "未入力アラート", sub: "公開済" },
      { type: "locked", text: "ロック中", sub: "未入力" },
    ],
  },
  {
    id: "a",
    name: "Aさん（先輩）",
    status: "locked",
    todayMiss: 2,
    weeklyAlerts: 8,
    monthlyAlerts: 22,
    dailyDays: [2, 1, 2, 1, 2],
    tacitCount: 9,
    slots: [
      { type: "tacit", text: "[前] 受領処理", sub: "独自:空欄許容" },
      { type: "tacit", text: "[中] 集計作業", sub: "独自:メモ列追加" },
      { type: "alert", text: "未入力アラート", sub: "公開済" },
      { type: "tacit", text: "[シ] CSV保存", sub: "独自:上書き" },
      { type: "tacit", text: "[請] 請求書コピー", sub: "独自:口座確認略" },
      { type: "alert", text: "未入力アラート", sub: "公開済" },
      { type: "official", text: "[本] 格納のみ", sub: "定型報告なし" },
      { type: "locked", text: "ロック中", sub: "未入力" },
    ],
  },
  {
    id: "c",
    name: "Cさん（同僚）",
    status: "submitted",
    todayMiss: 0,
    weeklyAlerts: 2,
    monthlyAlerts: 6,
    dailyDays: [0, 1, 0, 1, 0],
    tacitCount: 1,
    slots: [
      { type: "official", text: "[前] データ受領", sub: "公式基準" },
      { type: "official", text: "[中] 加工・集計", sub: "公式基準" },
      { type: "official", text: "[中] 加工・集計", sub: "公式基準" },
      { type: "official", text: "[シ] システム取込", sub: "公式基準" },
      { type: "official", text: "[請] 請求書発行", sub: "公式基準" },
      { type: "official", text: "[請] 請求書発行", sub: "公式基準" },
      { type: "official", text: "[本] 本社提出", sub: "定型報告済" },
      { type: "done", text: "完了確認", sub: "入力済" },
    ],
  },
  {
    id: "me",
    name: "あなた",
    status: "submitted",
    todayMiss: 0,
    weeklyAlerts: 0,
    monthlyAlerts: 0,
    dailyDays: [0, 0, 0, 0, 0],
    tacitCount: 0,
    slots: [
      { type: "confirmed", text: "[前] 受領3点確認", sub: "確定ルール" },
      { type: "confirmed", text: "[中] 作業シート加工", sub: "確定ルール" },
      { type: "confirmed", text: "[シ] 日付CSV取込", sub: "確定ルール" },
      { type: "confirmed", text: "[請] 請求書発行", sub: "確定ルール" },
      { type: "confirmed", text: "[本] 格納+チャット", sub: "確定ルール" },
      { type: "official", text: "ナレッジ棚卸し", sub: "差分更新" },
      { type: "official", text: "翌月分事前準備", sub: "準備中" },
      { type: "done", text: "完了・振り返り", sub: "入力済" },
    ],
  },
];

export const INITIAL_TODOS = [
  {
    id: 1,
    processCode: "前",
    title: "受領データの必須3項目（取引先コード・金額・対象月）を確認する",
    done: true,
  },
  {
    id: 2,
    processCode: "中",
    title: "作業用シートで加工後、提出用からメモ列を削除する",
    done: true,
  },
  {
    id: 3,
    processCode: "シ",
    title: "CSVファイル名に YYYYMMDD_部署名_請求 を付けて取込する",
    done: false,
  },
  {
    id: 4,
    processCode: "請",
    title: "前回コピー後に振込先口座と支払期日を指差し確認する",
    done: false,
  },
  {
    id: 5,
    processCode: "本",
    title: "指定フォルダ格納後にチャットで件数・合計金額を報告する",
    done: false,
  },
];

export const INITIAL_WEEKLY_SUMMARY =
  "今週わかった職場の法則：Aさんはスピード重視で省略しがちだが、最終チェッカーのBさんは「後工程（システム・本社）でエラーにならない形式」を重視している。迷ったらBさん基準＋日付証跡にしておけば安全。";
