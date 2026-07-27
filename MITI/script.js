const photo = document.getElementById("photo");
const dialog = document.getElementById("dialog");
const buttons = document.getElementById("buttons");
const btn1 = document.getElementById("btn1");
const btn2 = document.getElementById("btn2");
const gameover = document.getElementById("gameover");
const bgm = document.getElementById("bgm");

function setScene(number, message = "", position = "speech") {
  photo.style.opacity = "0";
  setTimeout(() => {
    photo.src = `images/scene${number}.jpeg`;
    photo.style.opacity = "1";
    dialog.className = position;
    dialog.textContent = message;
  }, 250);
}

function hideChoices() {
  buttons.style.display = "none";
}

function showChoices(firstLabel, firstAction, secondLabel, secondAction) {
  btn1.textContent = firstLabel;
  btn2.textContent = secondLabel;
  btn1.onclick = firstAction;
  btn2.onclick = secondAction;
  buttons.style.display = "grid";
}

function showEnding(title, buttonText, happy = false) {
  dialog.textContent = "";
  gameover.className = "show";
  gameover.innerHTML = `
    <div>
      <h1 class="${happy ? "happy" : ""}">${title}</h1>
      <button type="button" onclick="location.reload()">${buttonText}</button>
    </div>`;
}

function noGreeting() {
  bgm.volume = 0.35;
  bgm.play();
  hideChoices();
  setScene(2, "啊⋯");
  setTimeout(() => setScene(3, "壞孩子會"), 1750);
  setTimeout(() => {
    dialog.innerHTML="遭受懲罰哦";},3500);
    setTimeout(() => {
    setScene(4, "", "bottom");
    setTimeout(() => showEnding("YOU DIED", "重新開始"), 300);
  }, 6500);
}

function noName() {
hideChoices();

setScene(6, "⋯" );

setTimeout(() => {
setScene(7, "去死吧");
}, 3500);

setTimeout(() => {
setScene(8, "", "bottom");
setTimeout(() => showEnding("YOU DIED", "重新開始"), 300);
}, 6500);
}

function tellName() {
const nickname = prompt("請輸入名字：");
if (nickname === null || nickname.trim() === "") return;

hideChoices();

setScene(9, `${nickname.trim()} 啊`);

setTimeout(() => {
dialog.textContent = "真是可愛呢";
}, 1750);

// 黑畫面
setTimeout(() => {
photo.style.opacity = "0";
}, 3250);

// 婚紗圖
setTimeout(() => {
photo.src = "images/scene9.jpeg";
photo.style.opacity = "1";
dialog.textContent = "我們結婚吧";
}, 3750);

// Happy Ending
setTimeout(() => {
showEnding("🌸Happy Ending🌸", "重新遊玩", true);
}, 5500);
}

function greeting() {
  bgm.volume = 0.35;
  bgm.play();
  hideChoices();
  setScene(5, "你叫什麼名字");
  setTimeout(() => {
    showChoices("告訴她", tellName, "不告訴她", noName);
  }, 300);
}

dialog.textContent = "嗨！";
showChoices("打招呼：嗨", greeting, "不打招呼：⋯⋯", noGreeting);
