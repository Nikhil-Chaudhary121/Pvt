function nextPage() {
  window.location.href = "answer.html";
}

let step = 0;

function nextFeeling() {
  const text = document.getElementById("line");

  if (step === 0) {
    text.innerText =
      "I noticed your nature 🌸\n" +
      "so kind, so calm, so pure.";
  }

  else if (step === 1) {
    text.innerText =
      "The way you wanted to help me,\n" +
      "even without me asking 💙";
  }

  else if (step === 2) {
    text.innerText =
      "You supported me in everything I do,\n" +
      "and tried to help me in every way possible.";
  }

  else if (step === 3) {
    text.innerText =
      "You did so much for me…\n" +
      "more than you’ll ever know 🌊";
  }

  else if (step === 4) {
    text.innerText =
      "And somewhere between all this…\n" +
      "my heart chose you 💙";
  }
  else if (step === 5) {
    text.innerText =
      "Likhne ko toh itna kuch h ki sara din katam ho jae \n" +
      "isliye aaaj ke lie itna hi \n" +
      "Kuch special dekhna h toh nichee click kro abhi tk kya pd rhi ho \n"
  }

  step++;
}


function goGift() {
  window.location.href = "gift.html";
}

function playSong() {
  document.getElementById("song").play();
}

// Rose rain
const container = document.querySelector(".roses");
if (container) {
  for (let i = 0; i < 25; i++) {
    let rose = document.createElement("span");
    rose.innerText = "🌹";
    rose.style.left = Math.random() * 100 + "vw";
    rose.style.animationDuration = (3 + Math.random() * 4) + "s";
    container.appendChild(rose);
  }
}
