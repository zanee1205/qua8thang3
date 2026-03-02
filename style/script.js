// password lock logic
const PASSWORD = "080304"; // updated
let entered = "";

const loginScreen = document.getElementById("loginScreen");
const dots = Array.from(document.querySelectorAll(".dot"));
const keys = Array.from(document.querySelectorAll(".key"));
const backKey = document.getElementById("backKey");

function updateDisplay() {
  dots.forEach((dot, i) => {
    if (i < entered.length) {
      dot.classList.add("filled");
    } else {
      dot.classList.remove("filled");
    }
  });
}

let wrongCount = 0;
const warningTextEl = document.getElementById("warningText");

function checkPassword() {
  if (entered === PASSWORD) {
    loginScreen.remove();
    startAnimations();
  } else {
    wrongCount++;
    const remaining = Math.max(0, 5 - wrongCount);
    if (remaining > 0) {
      warningTextEl.textContent = `Sai mật khẩu, còn ${remaining} lần thử nữa trước khi khóa web và thiết bị`;
    } else {
      warningTextEl.textContent = "Cảnh báo: nhập sai 5 lần sẽ bị khóa web và thiết bị vĩnh viễn!";
    }
    const box = document.querySelector('.login-box');
    box.classList.add('shake');
    setTimeout(() => box.classList.remove('shake'), 500);
    entered = "";
    updateDisplay();
  }
}

keys.forEach(k => {
  k.addEventListener("click", () => {
    if (entered.length >= 6) return;
    entered += k.textContent;
    updateDisplay();
    if (entered.length === 6) checkPassword();
  });
  // visual feedback via class toggling
  k.addEventListener('mousedown', () => k.classList.add('pressed'));
  k.addEventListener('mouseup', () => k.classList.remove('pressed'));
  k.addEventListener('mouseleave', () => k.classList.remove('pressed'));
});

backKey.addEventListener("click", () => {
  entered = entered.slice(0, -1);
  updateDisplay();
});

// allow typing with keyboard while on login screen
document.addEventListener("keydown", (e) => {
  if (!loginScreen) return;
  if (e.key >= "0" && e.key <= "9") {
    const k = keys.find(k => k.textContent === e.key);
    if (k) k.click();
  } else if (e.key === "Backspace") {
    backKey.click();
  }
});

// prevent interaction with scene until asked


const PHRASES = [
  "anh Khuê đẹp trai",
  "I Love You Ánh Dương",
  "Yêu Ánh Dương ahuhu ❤️❤️❤️",
  "Sinh nhật vui vẻ ❤️",
  "Có em, mọi thứ đều trở nên kỳ diệu 🌙 💖",
  "8/3 ấm áp và bình yên nha 💖",
  "Chúc em luôn cười thật tươi 🌟💖",
  "Sinh nhật em ngọt ngào như một bản nhạc 🎶💖"
];

const scene = document.getElementById("scene");
const heartBtn = document.getElementById("heartBtn");
const musicPlayer = document.getElementById("musicPlayer");
const audioPlayer = document.getElementById("audioPlayer");
const playPauseBtn = document.getElementById("playPauseBtn");
const progressBar = document.getElementById("progressBar");
const progressFill = document.getElementById("progressFill");
const currentTimeEl = document.getElementById("currentTime");
const totalTimeEl = document.getElementById("totalTime");

const playIcon = document.getElementById("playIcon");
const pauseIcon = document.getElementById("pauseIcon");
const toggleBtn = document.getElementById("toggleBtn");

let isProcessing = false;
let firstClick = true;
let isPlaying = false;

function triggerRelease(e) {
  if (e.type === "keydown" && e.key !== "Enter" && e.key !== " ") {
    return;
  }
  e.preventDefault();

  if (isProcessing) return;
  isProcessing = true;

  // Activar música en el primer clic
  if (firstClick) {
    activateMusic();
    firstClick = false;
  }

  releasePhrase();

  setTimeout(() => {
    isProcessing = false;
  }, 300);
}

function activateMusic() {
  musicPlayer.classList.add("active");
  audioPlayer
    .play()
    .then(() => {
      isPlaying = true;
      showPauseIcon();
    })
    .catch((e) => {
      console.log("Error al reproducir audio:", e);
    });
}

function showPlayIcon() {
  playIcon.style.display = "block";
  pauseIcon.style.display = "none";
}

function showPauseIcon() {
  playIcon.style.display = "none";
  pauseIcon.style.display = "block";
}

function togglePlayPause() {
  if (isPlaying) {
    audioPlayer.pause();
    showPlayIcon();
    isPlaying = false;
  } else {
    audioPlayer
      .play()
      .then(() => {
        showPauseIcon();
        isPlaying = true;
      })
      .catch((e) => {
        console.log("Error al reproducir audio:", e);
      });
  }
}

function updateProgress() {
  if (audioPlayer.duration) {
    const progress = (audioPlayer.currentTime / audioPlayer.duration) * 100;
    progressFill.style.width = progress + "%";

    currentTimeEl.textContent = formatTime(audioPlayer.currentTime);
    totalTimeEl.textContent = formatTime(audioPlayer.duration);
  }
}

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return mins + ":" + (secs < 10 ? "0" : "") + secs;
}

function seekAudio(e) {
  const rect = progressBar.getBoundingClientRect();
  const clickX = e.clientX - rect.left;
  const newTime = (clickX / rect.width) * audioPlayer.duration;
  audioPlayer.currentTime = newTime;
}

heartBtn.addEventListener("click", triggerRelease);
heartBtn.addEventListener("keydown", triggerRelease);
playPauseBtn.addEventListener("click", togglePlayPause);
progressBar.addEventListener("click", seekAudio);
audioPlayer.addEventListener("timeupdate", updateProgress);
audioPlayer.addEventListener("loadedmetadata", updateProgress);

toggleBtn.addEventListener("click", () => {
  musicPlayer.classList.toggle("minimized");
});

function releasePhrase() {
  heartBtn.classList.add("clicked");
  setTimeout(() => heartBtn.classList.remove("clicked"), 700);

  createParticlesBurst();
  createFloatingHearts();
  createPhrase();
}

// small hearts that float upward after click
function createFloatingHearts() {
  const heartRect = heartBtn.getBoundingClientRect();
  const sceneRect = scene.getBoundingClientRect();
  const centerX = heartRect.left + heartRect.width / 2 - sceneRect.left;
  const centerY = heartRect.top + heartRect.height / 2 - sceneRect.top;

  const count = 6;
  for (let i = 0; i < count; i++) {
    const h = document.createElement("div");
    h.className = "floating-heart";
    h.textContent = "❤";

    h.style.left = centerX + rand(-30, 30) + "px";
    h.style.top = centerY + rand(-30, 30) + "px";
    h.style.setProperty("--drift", rand(-50, 50) + "px");

    scene.appendChild(h);
    h.addEventListener("animationend", () => h.remove(), { once: true });
  }
}

function createPhrase() {
  const phraseText = PHRASES[Math.floor(Math.random() * PHRASES.length)];
  const el = document.createElement("div");
  el.className = "phrase shooting";
  el.textContent = phraseText;

  const colors = [
    "linear-gradient(135deg, rgba(255, 182, 193, 0.9), rgba(139, 69, 119, 0.95))",
    "linear-gradient(135deg, rgba(147, 112, 219, 0.9), rgba(75, 0, 130, 0.95))",
    "linear-gradient(135deg, rgba(255, 105, 180, 0.9), rgba(199, 21, 133, 0.95))",
    "linear-gradient(135deg, rgba(255, 192, 203, 0.9), rgba(219, 112, 147, 0.95))"
  ];
  el.style.background = colors[Math.floor(Math.random() * colors.length)];

  const heartRect = heartBtn.getBoundingClientRect();
  const sceneRect = scene.getBoundingClientRect();

  const startX = heartRect.left + heartRect.width / 2 - sceneRect.left;
  const startY = heartRect.top + heartRect.height / 2 - sceneRect.top;

  el.style.left = startX + "px";
  el.style.top = startY + "px";

  const angle = Math.random() * 120 - 150;
  const shootForce = rand(150, 230);
  const shootX = Math.cos((angle * Math.PI) / 180) * shootForce;
  const shootY = Math.sin((angle * Math.PI) / 180) * shootForce;

  const fallDistance = rand(250, 450);
  const horizontalDrift = rand(-120, 120);
  const finalX = shootX + horizontalDrift;
  const finalY = shootY + fallDistance;

  const initialRotation = rand(-20, 20);
  const finalRotation = initialRotation + rand(-40, 40);
  const duration = rand(4.5, 6.5);

  el.style.setProperty("--shoot-x", shootX + "px");
  el.style.setProperty("--shoot-y", shootY + "px");
  el.style.setProperty("--final-x", finalX + "px");
  el.style.setProperty("--final-y", finalY + "px");
  el.style.setProperty("--rotation", initialRotation + "deg");
  el.style.setProperty("--final-rotation", finalRotation + "deg");
  el.style.setProperty("--duration", duration + "s");

  scene.appendChild(el);
  el.addEventListener("animationend", () => el.remove(), { once: true });
}

function createParticlesBurst() {
  const heartRect = heartBtn.getBoundingClientRect();
  const sceneRect = scene.getBoundingClientRect();
  const centerX = heartRect.left + heartRect.width / 2 - sceneRect.left;
  const centerY = heartRect.top + heartRect.height / 2 - sceneRect.top;

  const particleCount = rand(10, 15);
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("div");
    particle.className = "particle burst";

    particle.style.left = centerX + "px";
    particle.style.top = centerY + "px";

    const angle = Math.random() * 360;
    const distance = rand(50, 90);
    const x = Math.cos((angle * Math.PI) / 180) * distance;
    const y = Math.sin((angle * Math.PI) / 180) * distance;

    particle.style.setProperty("--particle-x", x + "px");
    particle.style.setProperty("--particle-y", y + "px");

    scene.appendChild(particle);
    particle.addEventListener("animationend", () => particle.remove(), {
      once: true,
    });
  }
}

const starsContainer = document.getElementById("starsContainer");

function initGalaxy() {
  const starCount = 150;
  const crossStarCount = 20;

  // Tạo sao nhỏ bình thường
  for (let i = 0; i < starCount; i++) {
    createStar("star");
  }

  // Tạo sao chữ thập
  for (let i = 0; i < crossStarCount; i++) {
    createStar("star-cross");
  }

  // Chu kỳ tạo sao băng
  setInterval(createShootingStar, 3000);
}

function createStar(className) {
  const star = document.createElement("div");
  star.className = className;

  const size = Math.random() * 2 + 1;
  if (className === "star") {
    star.style.width = size + "px";
    star.style.height = size + "px";
  }

  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 100 + "%";
  star.style.setProperty("--duration", Math.random() * 3 + 2 + "s");
  star.style.animationDelay = Math.random() * 5 + "s";

  starsContainer.appendChild(star);
}

function createShootingStar() {
  const star = document.createElement("div");
  star.className = "shooting-star";

  // Bắt đầu từ phía bên trái (mép trái hoặc góc trên trái)
  const startX = rand(-10, 30) + "%";
  const startY = rand(-10, 40) + "%";

  star.style.left = startX;
  star.style.top = startY;

  // Hướng bay chéo từ trái sang phải (góc từ 20 đến 45 độ)
  const angle = rand(20, 45);
  const duration = rand(1.2, 2.2) + "s";

  // Quãng đường bay dài để xuyên qua màn hình
  const distance = window.innerWidth + 500;
  const moveX = Math.cos(angle * Math.PI / 180) * distance + "px";
  const moveY = Math.sin(angle * Math.PI / 180) * distance + "px";

  star.style.setProperty("--angle", angle + "deg");
  star.style.setProperty("--duration", duration);
  star.style.setProperty("--move-x", moveX);
  star.style.setProperty("--move-y", moveY);

  starsContainer.appendChild(star);
  star.addEventListener("animationend", () => {
    star.remove();
  }, {
    once: true
  });
}


// Bầu trời lấp lánh và sao băng ngẫu nhiên
// initialize only after login removed (check in checkPassword)
function startAnimations() {
  initGalaxy();
  setInterval(createShootingStar, 3500);
}

// if login screen already gone (no need to wait)
if (!loginScreen) {
  startAnimations();
}

// petals effect runs regardless of login
function createPetal() {
  const p = document.createElement('div');
  p.className = 'petal';
  p.style.left = Math.random() * 100 + '%';
  p.style.animationDuration = (rand(4, 8)) + 's';
  // attach to loginScreen if visible, else scene
  const parent = loginScreen && document.body.contains(loginScreen) ? loginScreen : scene;
  parent.appendChild(p);
  p.addEventListener('animationend', () => p.remove(), { once: true });
}
setInterval(createPetal, 400);

function rand(min, max) {
  return Math.random() * (max - min) + min;
}



