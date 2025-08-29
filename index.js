let coins = 100;
let heartCount = 0;
let copyCount = 0;

function updateCoins() {
 document.getElementById("coinCount").textContent = coins;
}
function updateHeart() {
 document.getElementById("heartCount").textContent = heartCount;
}
function updateCopy() {
 document.getElementById("copyCount").textContent = copyCount;
}

function getCurrentTime() {
 let now = new Date();
 return now.toLocaleTimeString();
}

function makeCall(name, number) {
 if (coins < 20) {
  alert("You need at least 20 coins!");
  return;
 }

 coins -= 20;
 document.getElementById("coinCount").textContent = coins;

 alert("Calling " + name + " at " + number);

 var entry = document.createElement("div");
 entry.innerHTML = "<strong>" + name + "</strong> - " + number + " (" + new Date().toLocaleTimeString() + ")";
 document.getElementById("callHistory").appendChild(entry);
}


document.querySelectorAll(".call-btn").forEach(btn => {
 btn.addEventListener("click", function () {
  const card = btn.closest(".box");
  const name = card.dataset.name;
  const number = card.dataset.number;
  makeCall(name, number);
 });
});

document.querySelectorAll(".heart-btn").forEach(btn => {
 btn.addEventListener("click", function () {
  heartCount++;
  updateHeart();
 });
});

document.querySelectorAll(".copy-btn").forEach(btn => {
 btn.addEventListener("click", function () {
  const card = btn.closest(".box");
  const number = card.dataset.number;
  navigator.clipboard.writeText(number).then(() => {
   alert(`Hotline number ${number} copied!`);
   copyCount++;
   updateCopy();
  });
 });
});

document.getElementById("clearHistoryBtn").addEventListener("click", function () {
 document.getElementById("callHistory").innerHTML = "";
});

updateCoins();
updateHeart();
updateCopy();
