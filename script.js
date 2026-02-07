// ====================
// SCREENS MAPPING
// ====================
const screens = {
  0: document.getElementById('screen-0'),
  1: document.getElementById('screen-1'),
  2: document.getElementById('screen-2'),
  3: document.getElementById('screen-3'),
  yes: document.getElementById('screen-yes'),
  no1: document.getElementById('screen-no-1'),
  no2: document.getElementById('screen-no-2'),
  no3: document.getElementById('screen-no-3'),
  finalNo: document.getElementById('screen-final-no')
};

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const target = screens[id];
  if (target) {
    target.classList.add('active');
  } else {
    console.warn(`Screen not found: ${id}`);
  }
}

// ====================
// MUSIC CONTROL
// ====================
const music = document.getElementById('bgm');
if (music) {
  music.volume = 0.28;
  music.loop = true;
}

// ====================
// TYPING EFFECT
// ====================
const messages = [
  "I like you more than WiFi ❤️",
  "Tumhari ek smile meri saari tension le jaati hai…",
  "Main perfect nahi hoon,",
  "par tumhare liye hamesha real rahunga 💖",
  "Aaj Propose Day par ek sawaal hai… 💍"
];

let msgIndex = 0;
const typingEl = document.getElementById('typing-text');

function typeMessage() {
  if (msgIndex >= messages.length) {
    setTimeout(() => showScreen(3), 2000); // thoda extra pause last message ke baad
    return;
  }

  const text = messages[msgIndex];
  let i = 0;
  typingEl.textContent = "";

  const interval = setInterval(() => {
    typingEl.textContent += text[i];
    i++;
    if (i === text.length) {
      clearInterval(interval);
      msgIndex++;
      setTimeout(typeMessage, 1600); // emotional pause
    }
  }, 70); // smooth typing speed
}

// ====================
// NO BUTTON ESCAPE (mobile + desktop friendly)
// ====================
let noClickCount = 0;
const noBtn = document.getElementById('no');

function moveNoButton(e) {
  // Only move if first click attempt and random chance
  if (noClickCount === 0 && Math.random() > 0.2) {
    const x = Math.random() * 140 - 70;
    const y = Math.random() * 120 - 60;
    noBtn.style.transform = `translate(${x}px, ${y}px)`;
    noBtn.style.transition = 'transform 0.5s ease-out';
  }
}

if (noBtn) {
  noBtn.addEventListener('mouseover', moveNoButton);
  noBtn.addEventListener('touchstart', moveNoButton, { passive: true });

  noBtn.addEventListener('click', () => {
    noClickCount++;
    if (noClickCount === 1) showScreen('no1');
    else if (noClickCount === 2) showScreen('no2');
    else if (noClickCount === 3) showScreen('no3');
    noBtn.style.transform = 'translate(0, 0)'; // reset after click
  });
}

// ====================
// OPEN SURPRISE BUTTON
// ====================
const openBtn = document.getElementById('open-surprise');
if (openBtn) {
  openBtn.addEventListener('click', () => {
    showScreen(1);

    // Music play on user interaction (fixes autoplay block in mobile browsers)
    if (music) {
      music.play().catch(err => {
        console.log("Autoplay blocked:", err);
        // Optional: you can show a small "Tap to play music" message if needed
      });
    }

    setTimeout(() => showScreen(2), 1800);
    setTimeout(typeMessage, 2400); // thoda delay for dramatic effect
  });
}

// ====================
// YES BUTTON (main + final)
// ====================
const yesBtn = document.getElementById('yes');
const finalYesBtn = document.getElementById('final-yes');

if (yesBtn) {
  yesBtn.addEventListener('click', () => {
    showScreen('yes');
    if (music) music.currentTime = 0;
    confetti({
      particleCount: 160,
      spread: 110,
      origin: { y: 0.6 },
      colors: ['#ff69b4', '#ff1493', '#c71585', '#fff0f5']
    });
  });
}

if (finalYesBtn) {
  finalYesBtn.addEventListener('click', () => {
    showScreen('yes');
    confetti({
      particleCount: 220,
      spread: 150,
      origin: { y: 0.6 },
      colors: ['#ff69b4', '#ff1493', '#c71585', '#ffd1dc']
    });
  });
}

// ====================
// THINK BUTTONS
// ====================
document.getElementById('think1')?.addEventListener('click', () => showScreen('no2'));
document.getElementById('think2')?.addEventListener('click', () => showScreen('no3'));

// ====================
// STILL NO (respectful exit)
// ====================
document.getElementById('still-no')?.addEventListener('click', () => showScreen('finalNo'));

// ====================
// SHARE FUNCTION
// ====================
function shareLink() {
  const url = window.location.href;
  const text = `Someone made a really sweet proposal 💍❤️\nIt’s cute & respectful 🥹\nCheck this 👉 ${url}`;

  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text)
      .then(() => alert("Proposal text copied! Ab WhatsApp pe paste kar do 😏"))
      .catch(() => alert("Copy nahi hua, manually copy kar lo:\n\n" + text));
  } else {
    alert("Clipboard support nahi hai is browser mein:\n\n" + text);
  }
}

document.getElementById('share')?.addEventListener('click', shareLink);
document.getElementById('share2')?.addEventListener('click', shareLink);

// ====================
// PAGE LOAD SETUP (optional)
// ====================
window.addEventListener('load', () => {
  // Agar chahe toh yahan initial animation ya music preload kar sakte ho
  console.log("Propose Day page loaded 💖");
});