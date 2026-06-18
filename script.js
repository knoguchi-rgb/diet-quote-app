const quotes = [
  "今日の我慢は未来の自分への投資",
  "完璧より継続",
  "空腹は脂肪が燃えているサイン",
  "1日休んでもいい。2日連続はダメ",
  "痩せるまで諦めなければ失敗ではない",
  "昨日の自分に勝とう",
  "努力は体型に現れる",
  "食べたい気持ちは10分で消える"
];

const quoteElement = document.getElementById("quote");
const button = document.getElementById("nextBtn");

button.addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  quoteElement.textContent = quotes[randomIndex];
});
