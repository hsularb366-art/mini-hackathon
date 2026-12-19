const matrixData = [
  {
    step: "[前] データ受領",
    official: "必須項目：取引先コード・金額・対象月",
    personA: "空欄があっても一旦取り込んで後で開く",
    personB: "受領時点で全項目埋まっていないと差し戻し",
    myRule: "✓ 受領直後に必須3項目を確認し不足は即チャット確認",
    pitfall: "Aさん通りに進めるとBさんチェック時に怒られる"
  },
  {
    step: "[中] 加工・集計",
    official: "数値は半角・税込金額で統一",
    personA: "自分用メモ列を右端に追加して作業",
    personB: "余計な列やメモが残っているとNG",
    myRule: "✓ 作業用シートで加工後、提出用は指定列のみ残す",
    pitfall: "途中経過の見た目（余白・列）にBさんは厳しい"
  },
  {
    step: "[シ] システム取込",
    official: "CSV(UTF-8) / ファイル名規則あり",
    personA: "ファイル名は「請求データ_最新」で上書き",
    personB: "「YYYYMMDD_部署名_請求」形式が必須",
    myRule: "✓ 必ず日付プレフィックス付きで保存してから取込",
    pitfall: "上書き方式は履歴が追えず他責トラブルの元になる"
  },
  {
    step: "[請] 請求書発行",
    official: "支払サイト・振込先口座の一致確認",
    personA: "前回コピーで金額だけ書き換え",
    personB: "口座変更有無の履歴チェック印が必要",
    myRule: "✓ 前回コピー後、口座欄と支払期日を必ず指差し確認",
    pitfall: "金額さえ合っていればOKという油断が最も危険"
  },
  {
    step: "[本] 本社提出",
    official: "毎月25日 15:00締切 / 指定フォルダ格納",
    personA: "完了報告なしでフォルダに入れるだけ",
    personB: "格納後にチャットで件数・合計金額を報告",
    myRule: "✓ 格納後、定型文で件数と合計金額を即報告",
    pitfall: "報告なし文化でも本社提出だけは証跡を残す"
  }
];

const members = [
  { name: "Bさん（先輩）", status: "lock", todayMiss: 3, weekAlerts: 11 },
  { name: "Aさん（先輩）", status: "lock", todayMiss: 2, weekAlerts: 8 },
  { name: "Cさん（同僚）", status: "ok", todayMiss: 0, weekAlerts: 2 },
  { name: "あなた", status: "ok", todayMiss: 0, weekAlerts: 0 }
];

const timelineRows = [
  {
    name: "Aさん",
    slots: ["[前] 受領処理(独自:空欄許容)", "[中] 集計作業(独自:メモ列追加)", "⚠ 未入力アラート(公開済)", "[シ] CSV保存(独自:上書き)", "[請] 請求書コピー(独自:口座確認略)", "[本] 格納のみ", "🔒 ロック中(未入力)"]
  },
  {
    name: "Bさん",
    slots: ["[前] 差し戻し対応(基準:全項目必須)", "⚠ 未入力アラート(公開済)", "[中] 列削除チェック", "⚠ 未入力アラート(公開済)", "[シ] ファイル名修正", "⚠ 未入力アラート(公開済)", "🔒 ロック中(未入力)"]
  },
  {
    name: "Cさん",
    slots: ["[前] データ受領(公式基準)", "[中] 加工・集計(公式基準)", "[中] 加工・集計(公式基準)", "[シ] システム取込(UTF-8確認)", "[請] 請求書発行(公式基準)", "[本] 本社提出(定型報告済)", "[本] 完了確認"]
  },
  {
    name: "あなた",
    slots: ["[前] 受領3点確認(✓確定ルール)", "[中] 作業シート加工(✓確定ルール)", "[シ] 日付付CSV取込(✓確定ルール)", "[請] 請求書発行(✓確定ルール)", "[本] 格納+チャット報告(✓確定ルール)", "翌月分事前準備", "完了・振り返り"]
  }
];

function renderMatrix() {
  const body = document.getElementById("matrixBody");
  body.innerHTML = matrixData.map(row => `
    <tr>
      <td><strong>${row.step}</strong></td>
      <td>${row.official}</td>
      <td>${row.personA}</td>
      <td>${row.personB}</td>
      <td class="cell-ok">${row.myRule}</td>
      <td class="cell-danger">${row.pitfall}</td>
    </tr>
  `).join("");
}

function renderAlertBoard() {
  const body = document.getElementById("alertBoardBody");
  body.innerHTML = members.map(m => {
    const statusText = m.status === "ok" ? "✅ 入力済（14:30枠完了）" : "🔒 画面ロック中（14:30枠未入力）";
    const statusClass = m.status === "ok" ? "cell-ok" : "cell-danger";
    let hrStatus = "🟢 正常（ルール遵守）";
    let hrClass = "cell-ok";
    if (m.weekAlerts >= 10) {
      hrStatus = "🔴 基準超過（10回以上）→ 人事面談対象";
      hrClass = "cell-danger";
    } else if (m.weekAlerts >= 7) {
      hrStatus = `⚠ イエローカード（あと${10 - m.weekAlerts}回で面談）`;
      hrClass = "cell-warn";
    }
    return `
      <tr>
        <td><strong>${m.name}</strong></td>
        <td class="${statusClass}">${statusText}</td>
        <td>${m.todayMiss}</td>
        <td><strong>${m.weekAlerts}</strong></td>
        <td class="${hrClass}">${hrStatus}</td>
      </tr>
    `;
  }).join("");
}

function renderTimeline() {
  const body = document.getElementById("timelineBody");
  body.innerHTML = timelineRows.map(r => `
    <tr>
      <td><strong>${r.name}</strong></td>
      ${r.slots.map(s => {
        let cls = "";
        if (s.includes("未入力アラート")) cls = "cell-danger";
        else if (s.includes("ロック中")) cls = "cell-lock";
        else if (s.includes("✓") || s.includes("公式基準") || s.includes("完了")) cls = "cell-ok";
        return `<td class="${cls}">${s}</td>`;
      }).join("")}
    </tr>
  `).join("");
}

// Tabs
document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
  });
});

// Quick Record Form
document.getElementById("quickForm").addEventListener("submit", e => {
  e.preventDefault();
  const idx = Number(document.getElementById("processSelect").value);
  const key = document.getElementById("personSelect").value;
  const fact = document.getElementById("factInput").value.trim();
  const note = document.getElementById("noteInput").value.trim();
  if (!fact) return;

  matrixData[idx][key] = note ? `${fact}（${note}）` : fact;
  renderMatrix();

  const toast = document.getElementById("saveToast");
  toast.textContent = "左の比較マトリクスに反映しました！";
  document.getElementById("factInput").value = "";
  document.getElementById("noteInput").value = "";
  setTimeout(() => { toast.textContent = ""; }, 2500);
});

// Screen Lock Modal
const lockModal = document.getElementById("lockModal");
let lockProcess = "[前] データ受領";
let lockException = "公式基準";

document.getElementById("openLockBtn").addEventListener("click", () => {
  lockModal.classList.remove("hidden");
});

document.querySelectorAll("#lockProcessGroup .chip").forEach(chip => {
  chip.addEventListener("click", () => {
    document.querySelectorAll("#lockProcessGroup .chip").forEach(c => c.classList.remove("active"));
    chip.classList.add("active");
    lockProcess = chip.dataset.val;
  });
});

document.querySelectorAll("#lockExceptionGroup .chip").forEach(chip => {
  chip.addEventListener("click", () => {
    document.querySelectorAll("#lockExceptionGroup .chip").forEach(c => c.classList.remove("active"));
    chip.classList.add("active");
    lockException = chip.dataset.val;
  });
});

document.getElementById("lockForm").addEventListener("submit", e => {
  e.preventDefault();
  const memo = document.getElementById("lockMemo").value.trim();
  timelineRows[3].slots[6] = `${lockProcess} (${lockException}${memo ? ": " + memo : ""})`;
  members[3].status = "ok";
  renderTimeline();
  renderAlertBoard();
  document.getElementById("lockMemo").value = "";
  lockModal.classList.add("hidden");
});

renderMatrix();
renderAlertBoard();
renderTimeline();