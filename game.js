const words = [
  "おはようございます。昨日より今日十人多くのお客様にご来店いただけるよう極めて感じの良い挨拶と接客につとめます。私たちはお客様から給料を頂いております。",
  "サーモン", "つな", "エビ", "うに"
];

let currentWord = "";
let currentIndex = 0;
let startTime = 0;

let timeLimit = 10; // 単語ごとの制限時間（秒）
let timeRemaining = timeLimit;
let interval;

const target = document.getElementById("target");
const input = document.getElementById("input");
const result = document.getElementById("result");
const enemy = document.getElementById("enemy");
const timerElem = document.getElementById("time");

target.addEventListener("click", startGame);
document.addEventListener("keydown", handleKey);

function startGame() {
  currentWord = words[Math.floor(Math.random() * words.length)];
  currentIndex = 0;
  startTime = Date.now();
  timeRemaining = timeLimit;
  input.textContent = "";
  result.textContent = "";
  target.textContent = currentWord;

  updateEnemyPosition();

  clearInterval(interval);
  interval = setInterval(gameLoop, 100); // 0.1秒ごとに更新
}

function handleKey(e) {
  if (!currentWord) return;

  if (e.key === currentWord[currentIndex]) {
    currentIndex++;
    input.textContent = currentWord.substring(0, currentIndex);

    if (currentIndex === currentWord.length) {
      const time = ((Date.now() - startTime) / 1000).toFixed(2);
      result.textContent = `クリア！ 所要時間: ${time} 秒`;
      currentWord = "";
      clearInterval(interval);
      enemy.style.transform = "translateX(-50%) scale(0.2)";
      enemy.style.bottom = "50px";
    }
  }
}

function gameLoop() {
  timeRemaining -= 0.1;
  if (timeRemaining <= 0) {
    gameOver();
    return;
  }
  timerElem.textContent = timeRemaining.toFixed(1);
  updateEnemyPosition();
}

function updateEnemyPosition() {
  const progress = (timeLimit - timeRemaining) / timeLimit; // 0〜1
  const minScale = 0.2; // 奥にある拳
  const maxScale = 1;   // 手前の拳
  const scale = minScale + (maxScale - minScale) * progress;
  enemy.style.transform = `translateX(-50%) scale(${scale})`;

  const minBottom = 50;   // 奥にある位置
  const maxBottom = 400;  // 手前に迫る位置
  enemy.style.bottom = `${minBottom + (maxBottom - minBottom) * progress}px`;
}

function gameOver() {
  clearInterval(interval);
  result.textContent = "ゲームオーバー！";
  currentWord = "";
  enemy.style.transform = "translateX(-50%) scale(0.2)";
  enemy.style.bottom = "50px";
}

}
