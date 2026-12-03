const products = [
  { name: "ノート", price: 1200 },
  { name: "ペン", price: 300 },
  { name: "バッグ", price: 2500 }
];

// 商品名と価格をConsoleに表示する
for (const product of products) {
  console.log(product.name + "：" + product.price + "円");
}

function calculate() {
  const result = document.getElementById("result");

  try {
    let total = 0;

    // ペンを除外し、合計が3000円を超えたら繰り返しを終了する
    for (const product of products) {
      if (product.name === "ペン") {
        continue;
      }

      total += product.price;

      if (total > 3000) {
        break;
      }
    }

    const membership = document.getElementById("membership").value;
    let discountRate;

    // 会員区分に応じて割引率を決める
    switch (membership) {
      case "general":
        discountRate = 0;
        break;
      case "member":
        discountRate = 0.05;
        break;
      case "premium":
        discountRate = 0.10;
        break;
      default:
        throw new Error("会員区分が正しくありません。");
    }

    const discount = Math.floor(total * discountRate);

    // 商品合計が5000円以上なら送料を無料にする
    let shipping;
    if (total >= 5000) {
      shipping = 0;
    } else {
      shipping = 500;
    }

    const payment = total - discount + shipping;

    let message;
    if (payment >= 5000) {
      message = "ご購入ありがとうございます";
    } else {
      message = "あと少しで送料無料です";
    }

    result.innerHTML =
      "<p>商品合計：" + total + "円</p>" +
      "<p>割引額：" + discount + "円</p>" +
      "<p>送料：" + shipping + "円</p>" +
      "<p>支払合計：" + payment + "円</p>" +
      "<p>" + message + "</p>";

    console.log("totalのデータ型：" + typeof total);

  } catch (error) {
    result.textContent = "エラー：" + error.message;
  }
}

document
  .getElementById("calculateButton")
  .addEventListener("click", calculate);