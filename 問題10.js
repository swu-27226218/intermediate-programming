// HTMLの要素を取得する
const button = document.getElementById("calcButton");
const input = document.getElementById("timesInput");
const result = document.getElementById("result");

// 合計を求める関数
function sumTimes(times) {
  let total = 0;

  for (const time of times) {
    total += time;
  }

  return total;
}

// 平均を求める関数リテラル
const averageTimes = function (times) {
  return sumTimes(times) / times.length;
};

// 最大値と最小値を求めるアロー関数
const getMaxMin = (times) => {
  return [Math.max(...times), Math.min(...times)];
};

// デフォルト引数を使う関数
function showMessage(title, message = "集計が完了しました") {
  console.log(title + ": " + message);
}

// 残余引数を使って合計を求める
function sumAll(...values) {
  let total = 0;

  for (const value of values) {
    total += value;
  }

  return total;
}

// コールバック関数を実行する
function forEachTime(times, callback) {
  times.forEach((time) => {
    callback(time);
  });
}

// ボタンを押したときの処理
button.addEventListener("click", function () {
  const inputValues = input.value.split(",");

  // 空欄や数値以外の入力を確認する
  const times = inputValues.map(Number);

  if (
    inputValues.some((value) => value.trim() === "") ||
    times.some((time) => !Number.isFinite(time) || time < 0)
  ) {
    result.textContent = "0以上の数値をカンマ区切りで入力してください。";
    return;
  }

  console.log(times);

  // 合計と平均を計算する
  const total = sumTimes(times);
  const average = averageTimes(times);

  // 分割代入で最大値と最小値を受け取る
  const [max, min] = getMaxMin(times);
  console.log(max, min);

  // スプレッド構文で残余引数の関数を呼び出す
  console.log("残余引数の合計：" + sumAll(...times));

  // 各学習時間をコンソールに表示する
  forEachTime(times, (time) => {
    console.log(time + " 分");
  });

  // 集計結果を画面に表示する
  result.innerHTML =
    "<p>合計：" + total + " 分</p>" +
    "<p>平均：" + average + " 分</p>" +
    "<p>最大：" + max + " 分</p>" +
    "<p>最小：" + min + " 分</p>";

  showMessage("結果", "画面に表示しました");
  showMessage("集計");
});