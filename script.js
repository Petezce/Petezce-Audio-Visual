/* ================= ELITE UI ENGINE ================= */

/* ===== Smooth Scroll Enhancement ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});

/* ===== Navbar Scroll Effect (Dynamic Audio Feel) ===== */
const nav = document.querySelector("nav");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    nav.style.background = "rgba(0,0,0,0.75)";
    nav.style.boxShadow = "0 0 25px rgba(255,122,0,0.2)";
    nav.style.transform = "scale(0.98)";
  } else {
    nav.style.background = "rgba(0,0,0,0.4)";
    nav.style.boxShadow = "none";
    nav.style.transform = "scale(1)";
  }
});

/* ===== Scroll Reveal System ===== */
const reveals = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
    }
  });
}, {
  threshold: 0.15
});

reveals.forEach(el => revealObserver.observe(el));

/* ===== Hero Parallax (Cinematic Feel) ===== */
const heroImage = document.querySelector("header img");

window.addEventListener("scroll", () => {
  if (!heroImage) return;
  let offset = window.scrollY * 0.4;
  heroImage.style.transform = `translateY(${offset}px) scale(1.1)`;
});

/* ===== Typing Effect (Media Energy Text) ===== */
const heroText = document.querySelector("header h1");

if (heroText) {
  const text = heroText.textContent;
  heroText.textContent = "";

  let i = 0;

  function typeEffect() {
    if (i < text.length) {
      heroText.textContent += text.charAt(i);
      i++;
      setTimeout(typeEffect, 60);
    }
  }

  window.addEventListener("load", typeEffect);
}

/* ===== Button Ripple (Audio Pulse Simulation) ===== */
document.querySelectorAll(".btn").forEach(btn => {
  btn.addEventListener("click", function (e) {
    const ripple = document.createElement("span");

    const rect = this.getBoundingClientRect();
    ripple.style.left = `${e.clientX - rect.left}px`;
    ripple.style.top = `${e.clientY - rect.top}px`;

    ripple.classList.add("ripple-effect");

    this.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);
  });
});

/* Add ripple style dynamically */
const style = document.createElement("style");
style.innerHTML = `
.ripple-effect {
  position: absolute;
  width: 20px;
  height: 20px;
  background: rgba(255,122,0,0.6);
  border-radius: 50%;
  transform: scale(0);
  animation: ripple 0.6s linear;
  pointer-events: none;
}

@keyframes ripple {
  to {
    transform: scale(12);
    opacity: 0;
  }
}

.btn {
  position: relative;
  overflow: hidden;
}
`;
document.head.appendChild(style);

/* ===== Hover Audio-Like Energy Pulse ===== */
document.querySelectorAll("article, nav ul li a, .btn").forEach(el => {
  el.addEventListener("mouseenter", () => {
    el.style.transition = "0.3s ease";
    el.style.filter = "drop-shadow(0 0 10px rgba(255,122,0,0.6))";
    el.style.transform = "scale(1.03)";
  });

  el.addEventListener("mouseleave", () => {
    el.style.filter = "none";
    el.style.transform = "scale(1)";
  });
});

/* ===== Micro Background Pulse (Audio Vibe Simulation) ===== */
setInterval(() => {
  document.body.style.background = `
    radial-gradient(circle at ${Math.random() * 100}% ${Math.random() * 100}%,
    rgba(255,122,0,0.08),
    #070707 60%)
  `;
}, 4000);

/* ================= GSAP INTRO ANIMATIONS ================= */
window.addEventListener("load", () => {
  gsap.from("nav", { y: -80, opacity: 0, duration: 1 });
  gsap.from("header h1", { y: 60, opacity: 0, duration: 1, delay: 0.3 });
  gsap.from("header p", { y: 40, opacity: 0, duration: 1, delay: 0.5 });
  gsap.from(".btn", { scale: 0.8, opacity: 0, duration: 0.8, stagger: 0.2, delay: 0.7 });
});
/* ================= AUDIO REACTIVE SYSTEM ================= */
let audioContext;
let analyser;
let dataArray;

function initAudio() {
  navigator.mediaDevices.getUserMedia({ audio: true })
    .then(stream => {
      audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const source = audioContext.createMediaStreamSource(stream);

      analyser = audioContext.createAnalyser();
      analyser.fftSize = 64;

      source.connect(analyser);

      dataArray = new Uint8Array(analyser.frequencyBinCount);

      animateAudio();
    })
    .catch(err => console.log("Mic access denied:", err));
}

function animateAudio() {
  requestAnimationFrame(animateAudio);

  analyser.getByteFrequencyData(dataArray);

  let avg = dataArray.reduce((a, b) => a + b, 0) / dataArray.length;

  // Pulse effect based on sound
  document.body.style.filter = `brightness(${1 + avg / 300})`;

  document.querySelectorAll("article").forEach(card => {
    card.style.transform = `scale(${1 + avg / 1000})`;
  });
}

/* Start audio on first click */
document.body.addEventListener("click", initAudio, { once: true });
/* ================= 3D TILT CARDS ================= */
document.querySelectorAll("article").forEach(card => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = ((y / rect.height) - 0.5) * -15;
    const rotateY = ((x / rect.width) - 0.5) * 15;

    card.style.transform = `
      perspective(1000px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      scale(1.03)
    `;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "none";
  });
});
/* ================= MOBILE MENU ================= */
const toggle = document.querySelector(".menu-toggle");
const menu = document.querySelector("nav ul");

if (toggle) {
  toggle.addEventListener("click", () => {
    menu.classList.toggle("active");

    gsap.to(menu, {
      x: menu.classList.contains("active") ? 0 : -200,
      opacity: menu.classList.contains("active") ? 1 : 0,
      duration: 0.4
    });
  });
}
/* ================= AI CHATBOT ================= */
const chatBox = document.createElement("div");
chatBox.id = "chatbot";
chatBox.innerHTML = `
  <div id="chatlog"></div>
  <input id="chatinput" placeholder="Ask something..." />
`;
document.body.appendChild(chatBox);

const chatlog = document.getElementById("chatlog");
const chatinput = document.getElementById("chatinput");

chatinput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    const msg = chatinput.value;
    chatlog.innerHTML += `<p><b>You:</b> ${msg}</p>`;

    let reply = getBotReply(msg);

    chatlog.innerHTML += `<p><b>AI:</b> ${reply}</p>`;
    chatinput.value = "";
  }
});

function getBotReply(msg) {
  msg = msg.toLowerCase();

  if (msg.includes("design")) return "Design is the language of visual communication.";
  if (msg.includes("website")) return "A great website blends UI, UX, and speed.";
  if (msg.includes("hello")) return "Hello! Ready to create something amazing?";
  
  return "I am still learning, but I understand creativity & ideas.";
}
const chatStyle = document.createElement("style");
chatStyle.innerHTML = `
#chatbot {
  position: fixed;
  bottom: 20px;
  right: 20px;
  width: 260px;
  background: rgba(0,0,0,0.8);
  border: 1px solid rgba(255,122,0,0.3);
  padding: 10px;
  border-radius: 12px;
  color: white;
  font-size: 12px;
}

#chatinput {
  width: 100%;
  margin-top: 8px;
  padding: 6px;
  border: none;
  outline: none;
  background: #111;
  color: white;
}
`;
document.head.appendChild(chatStyle);