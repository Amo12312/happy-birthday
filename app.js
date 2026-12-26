(function () {
  const cfg = window.BIRTHDAY_CONFIG || BIRTHDAY_CONFIG;

  // 1. Hero & Meta
  document.getElementById("heroEyebrow").textContent = cfg.hero.eyebrow;
  document.getElementById("heroTitle").textContent = cfg.hero.title;
  document.getElementById("heroMsg").textContent = cfg.hero.message;
  document.getElementById("heroSignoff").textContent = `— Always yours, ${cfg.boyfriendName}`;
  document.getElementById("modalSignoff").textContent = `— ${cfg.boyfriendName} 💜`;
  document.getElementById("footerNames").textContent = `${cfg.boyfriendName} 💜 ${cfg.girlfriendName}`;

  // Floating particles
  const particlesEl = document.getElementById("bgParticles");
  for (let i = 0; i < 18; i++) {
    const p = document.createElement("span");
    p.className = "particle";
    const size = 6 + Math.random() * 10;
    p.style.width = `${size}px`;
    p.style.height = `${size}px`;
    p.style.left = `${Math.random() * 100}%`;
    p.style.animationDuration = `${10 + Math.random() * 14}s`;
    p.style.animationDelay = `${-Math.random() * 14}s`;
    particlesEl.appendChild(p);
  }

  // Confetti
  function launchConfetti() {
    const canvas = document.getElementById("confettiCanvas");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ["#7C4DFF", "#B39DDB", "#E1BEE7", "#FFFFFF", "#FFD54F"];
    const pieces = Array.from({ length: 85 }, () => ({
      x: canvas.width / 2 + (Math.random() - 0.5) * 320,
      y: canvas.height * 0.45,
      vx: (Math.random() - 0.5) * 14,
      vy: -Math.random() * 13 - 4,
      size: 6 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 95,
    }));

    function frame() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      pieces.forEach((p) => {
        if (p.life > 0) {
          alive = true;
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.35;
          p.life -= 1;
          ctx.fillStyle = p.color;
          ctx.globalAlpha = Math.max(0, p.life / 95);
          ctx.fillRect(p.x, p.y, p.size, p.size * 0.6);
        }
      });
      if (alive) requestAnimationFrame(frame);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    frame();
  }
  document.getElementById("celebrateBtn").addEventListener("click", launchConfetti);

  // 2. Music Player
  const musicTitle = document.getElementById("musicTitle");
  const musicArtist = document.getElementById("musicArtist");
  const musicToggle = document.getElementById("musicToggle");
  const musicBtnIcon = document.getElementById("musicBtnIcon");
  const musicBtnText = document.getElementById("musicBtnText");
  const musicDisc = document.getElementById("musicDisc");
  const bgAudio = document.getElementById("bgAudio");

  let useChimeFallback = !cfg.music.audioUrl;
  musicTitle.textContent = cfg.music.title;
  musicArtist.textContent = cfg.music.audioUrl ? cfg.music.artist : "Tap to play ambient chime";
  if (cfg.music.audioUrl) {
    bgAudio.src = cfg.music.audioUrl;
    bgAudio.addEventListener("error", () => {
      useChimeFallback = true;
      musicArtist.textContent = "Add khat.mp3 in assets/ (playing chime)";
    });
  }

  let isPlaying = false;
  let chimeTimer = null;

  function playSoftChime() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [261.63, 329.63, 392.0, 493.88].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.001, ctx.currentTime + idx * 0.15);
      gain.gain.exponentialRampToValueAtTime(0.035, ctx.currentTime + idx * 0.15 + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + idx * 0.15 + 2.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + idx * 0.15);
      osc.stop(ctx.currentTime + idx * 0.15 + 2.3);
    });
  }

  function updateMusicUI() {
    musicBtnIcon.textContent = isPlaying ? "❚❚" : "▶";
    musicBtnText.textContent = isPlaying ? "Pause" : "Play";
    musicDisc.classList.toggle("playing", isPlaying);
  }

  function startMusic() {
    if (isPlaying) return;
    if (!useChimeFallback && cfg.music.audioUrl) {
      bgAudio.play().then(() => {
        isPlaying = true;
        updateMusicUI();
      }).catch(() => {
        // Browser blocked unmuted autoplay; will start on first tap
      });
    } else {
      isPlaying = true;
      playSoftChime();
      chimeTimer = setInterval(playSoftChime, 4500);
      updateMusicUI();
    }
  }

  function stopMusic() {
    isPlaying = false;
    if (!useChimeFallback && cfg.music.audioUrl) bgAudio.pause();
    clearInterval(chimeTimer);
    updateMusicUI();
  }

  musicToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    if (isPlaying) stopMusic();
    else startMusic();
  });

  // Auto-play on load; if browser blocks sound, start on first tap/key
  startMusic();
  const unlockAudio = () => {
    if (!isPlaying) startMusic();
    document.removeEventListener("pointerdown", unlockAudio);
    document.removeEventListener("keydown", unlockAudio);
  };
  document.addEventListener("pointerdown", unlockAudio);
  document.addEventListener("keydown", unlockAudio);

  // 3. 14-Photo & Video Scrollable Timeline
  const timelineEl = document.getElementById("timelineContainer");
  cfg.memories.forEach((m) => {
    const item = document.createElement("article");
    item.className = "timeline-item";
    const isVideo = /\.(mp4|webm|mov)$/i.test(m.photo || "");
    const mediaTag = isVideo
      ? `<video class="timeline-photo" src="${m.photo}" controls playsinline preload="metadata"></video>`
      : `<img class="timeline-photo" src="${m.photo}" alt="${m.title}" loading="lazy" />`;

    item.innerHTML = `
      <div class="timeline-media">
        <div class="timeline-polaroid">
          ${mediaTag}
          <p class="polaroid-caption">${m.caption}</p>
        </div>
      </div>
      <div class="timeline-card">
        <span class="timeline-year">${m.tag}</span>
        <h3>${m.title}</h3>
        <p>${m.wish}</p>
      </div>
    `;
    timelineEl.appendChild(item);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".timeline-item").forEach((el) => observer.observe(el));

  // 4. Tap-to-Open Envelopes Modal
  const envelopesEl = document.getElementById("envelopesGrid");
  const modal = document.getElementById("envelopeModal");
  const modalClose = document.getElementById("modalClose");
  const modalSeal = document.getElementById("modalSeal");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");

  cfg.envelopes.forEach((env) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "envelope-card";
    btn.innerHTML = `<div class="wax-seal">${env.seal}</div><h3>${env.title}</h3>`;
    btn.addEventListener("click", () => {
      modalSeal.textContent = env.seal;
      modalTitle.textContent = env.title;
      modalBody.textContent = env.letter;
      modal.hidden = false;
    });
    envelopesEl.appendChild(btn);
  });

  const closeModal = () => { modal.hidden = true; };
  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

  // 5. 8 Tap-to-Flip Wishes
  const wishesEl = document.getElementById("wishesGrid");
  cfg.wishes.forEach((w) => {
    const card = document.createElement("div");
    card.className = "flip-card";
    card.innerHTML = `
      <div class="flip-card-inner">
        <div class="flip-front">
          <span class="flip-front-num">${w.label}</span>
          <span class="flip-front-hint">Tap to reveal 💜</span>
        </div>
        <div class="flip-back">
          <p>${w.text}</p>
        </div>
      </div>
    `;
    card.addEventListener("click", () => card.classList.toggle("flipped"));
    wishesEl.appendChild(card);
  });

  // 6. Vouchers
  const vouchersEl = document.getElementById("vouchersGrid");
  const redeemedSet = new Set(JSON.parse(localStorage.getItem("bf_vouchers") || "[]"));

  cfg.vouchers.forEach((v) => {
    const isRedeemed = redeemedSet.has(v.id);
    const card = document.createElement("div");
    card.className = `voucher-card${isRedeemed ? " redeemed" : ""}`;
    card.innerHTML = `
      <div>
        <div class="voucher-icon">${v.icon}</div>
        <h3>${v.title}</h3>
        <p class="voucher-sub">${v.subtitle}</p>
      </div>
      <button type="button" class="btn-redeem">${isRedeemed ? "Claimed 💜" : "Claim"}</button>
    `;
    const btn = card.querySelector(".btn-redeem");
    btn.addEventListener("click", () => {
      if (redeemedSet.has(v.id)) return;
      redeemedSet.add(v.id);
      localStorage.setItem("bf_vouchers", JSON.stringify([...redeemedSet]));
      card.classList.add("redeemed");
      btn.textContent = "Claimed 💜";
      launchConfetti();
    });
    vouchersEl.appendChild(card);
  });
})();
