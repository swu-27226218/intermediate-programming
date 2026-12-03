"use strict";

const applications = [
  {
    id: "AB1001",
    name: "  山田 花子  ",
    fee: "5000",
    courses: ["JavaScript", "HTML", "JavaScript"],
    appliedAt: "2026-11-20"
  },
  {
    id: "CD2002",
    name: " 佐藤 太郎 ",
    fee: "abc",
    courses: ["CSS", "HTML", "CSS"],
    appliedAt: "2026-11-22"
  },
  {
    id: "A3003",
    name: " 鈴木 一郎 ",
    fee: "3500",
    courses: ["JavaScript", "CSS"],
    appliedAt: "2026-11-24"
  }
];

const eventDate = new Date("2026-12-10T00:00:00");
const referenceDate = new Date("2026-11-27T00:00:00");

const summary = document.getElementById("summary");
const resultTable = document.getElementById("resultTable");
const dateResult = document.getElementById("dateResult");
const mapResult = document.getElementById("mapResult");
const jsonResult = document.getElementById("jsonResult");
const restoreResult = document.getElementById("restoreResult");

function calculateDaysUntilEvent() {
  const millisecondsPerDay = 1000 * 60 * 60 * 24;
  return Math.round((eventDate.getTime() - referenceDate.getTime()) / millisecondsPerDay);
}

function processApplications() {
  const idPattern = /^[A-Z]{2}\d{4}$/;
  const validApplications = [];
  const applicantMap = new Map();
  const rows = [];

  applications.forEach((application) => {
    const cleanName = application.name.trim();
    const idIsValid = idPattern.test(application.id);
    const feeNumber = Number(application.fee);
    const feeIsValid = !Number.isNaN(feeNumber);
    const discountedFee = feeIsValid ? Math.round(feeNumber * 0.9) : null;
    const uniqueCourses = [...new Set(application.courses)];
    const isRegistered = idIsValid && feeIsValid;

    rows.push(`
      <tr>
        <td>${application.id}</td>
        <td>${cleanName}</td>
        <td>${idIsValid ? "形式OK" : "形式NG"}</td>
        <td>${feeIsValid ? `${discountedFee.toLocaleString()}円` : "参加費不正"}</td>
        <td>${uniqueCourses.join("、")}</td>
        <td>${isRegistered ? "登録有効" : "登録無効"}</td>
      </tr>
    `);

    if (isRegistered) {
      const validApplication = {
        id: application.id,
        name: cleanName,
        discountedFee,
        courses: uniqueCourses,
        appliedAt: application.appliedAt
      };
      validApplications.push(validApplication);
      applicantMap.set(application.id, cleanName);
    }
  });

  resultTable.innerHTML = rows.join("");
  summary.textContent = `全${applications.length}件を処理しました。有効な申込は${validApplications.length}件です。`;
  summary.classList.remove("muted");
  dateResult.textContent = `開催日（2026年12月10日）まで、基準日（2026年11月27日）から${calculateDaysUntilEvent()}日です。`;

  const searchId = "AB1001";
  mapResult.textContent = `申込番号 ${searchId} の申込者：${applicantMap.get(searchId) ?? "該当者なし"}`;

  const jsonText = JSON.stringify(validApplications, null, 2);
  jsonResult.textContent = jsonText;

  const restoredApplications = JSON.parse(jsonText);
  const restoredNames = restoredApplications.map((application) => application.name);
  restoreResult.textContent = restoredNames.length > 0 ? restoredNames.join("、") : "有効な申込者はいません。";
}

function resetDisplay() {
  resultTable.innerHTML = "";
  summary.textContent = "ボタンを押すと処理結果が表示されます。";
  summary.classList.add("muted");
  dateResult.textContent = "未処理";
  mapResult.textContent = "未処理";
  jsonResult.textContent = "未処理";
  restoreResult.textContent = "未処理";
}

document.getElementById("runButton").addEventListener("click", processApplications);
document.getElementById("resetButton").addEventListener("click", resetDisplay);
