// 選んだ個数をブラウザに保存する { id: 個数 }
export function loadCart() {
  try {
    return JSON.parse(localStorage.getItem("haru-cart")) || {};
  } catch {
    return {};
  }
}
export function saveCart(cart) {
  try {
    localStorage.setItem("haru-cart", JSON.stringify(cart));
  } catch {}
}
