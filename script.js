/**
 * ============================================================================
 * WEDDING INVITATION CONFIGURATION & INTERACTIVE SCRIPT
 * Dr. Sumayya & Mohammad | 11 January 2027
 * Vanilla JavaScript (No frameworks, lightweight, 60fps)
 * ============================================================================
 */

// --- Central Editable Configuration ---
const WEDDING_CONFIG = {
  couplePair: "Dr. Sumayya & Mohammad",

  // Couple Details
  bride: {
    title: "Dr.",
    name: "Sumayya",
    fullName: "Dr. Sumayya",
    parents: "Mr. Siddique MP & Mrs. Fousiya KVP",
    residence: "Jisthimahal, Koyilandivalappu, Vatakara"
  },
  groom: {
    name: "Mohammad",
    fullName: "Mohammad",
    parents: "S/o. Mr. Ashraf K & Mrs. Sulaikha Ashraf",
    residence: "Dofar house, Ilahiya Masjid road, Kottakkal"
  },

  // Marriage Ceremony Event (The Single Official Event)
  weddingEvent: {
    title: "Marriage Ceremony",
    dateISO: "2027-01-11T11:00:00+05:30", // Monday, 11 Jan 2027, 11:00 AM IST
    dateFormatted: "Monday, 11 January 2027",
    hijriDate: "3 Sha'ban 1448 AH",
    timeFormatted: "11:00 AM",
    venueName: "Shadi Mahal Auditorium",
    venueAddress: "Customs Road, Vatakara, Kerala",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Shadi+Mahal+Auditorium+Customs+Road+Vatakara"
  },

  // Special Acknowledgements
  specialThanks: {
    names: "Muhammed Shareef, Salman KVP",
    families: "KVP Family & MP Family"
  },

  // Audio settings
  audio: {
    source: "assets/music.mp3",
    storageKey: "wedding_music_muted"
  }
};

document.addEventListener("DOMContentLoaded", () => {
  initPageLoader();
  initScrollProgressBar();
  initAmbientCanvas();
  initEnvelopeInteraction();
  initCountdownTimer();
  initScrollAnimations();
  initAudioPlayer();
  initTapRipples();
});

/* ==========================================================================
   1. PAGE-LOAD INTRO LOADER (Gold ring drawing + Font/Music preload)
   ========================================================================== */
function initPageLoader() {
  const loader = document.getElementById("page-loader");
  if (!loader) return;

  const audio = document.getElementById("bg-music");
  if (audio) audio.load();

  // Wait for window load and web fonts
  const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
  const windowLoaded = new Promise((resolve) => {
    if (document.readyState === "complete") {
      resolve();
    } else {
      window.addEventListener("load", resolve, { once: true });
    }
  });

  Promise.all([fontsReady, windowLoaded]).then(() => {
    // Allow the gold ECG heartbeat line + heart SVG to finish drawing gracefully
    setTimeout(() => {
      loader.classList.add("loaded");
      setTimeout(() => loader.remove(), 900);
    }, 1650);
  });
}

/* ==========================================================================
   2. SCROLL PROGRESS BAR (Thin gold indicator at top of page)
   ========================================================================== */
function initScrollProgressBar() {
  const bar = document.getElementById("scroll-progress-bar");
  if (!bar) return;

  window.addEventListener(
    "scroll",
    () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      bar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    },
    { passive: true }
  );
}

/* ==========================================================================
   3. AMBIENT BACKGROUND CANVAS: GOLDEN BOKEH SPARKLES & ROSE PETALS
   ========================================================================== */
function initAmbientCanvas() {
  const canvas = document.getElementById("ambient-canvas");
  if (!canvas) return;

  // Respect prefers-reduced-motion
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    canvas.style.display = "none";
    return;
  }

  const ctx = canvas.getContext("2d");
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const isMobile = window.innerWidth < 768;
  const TOTAL_BOKEH = isMobile ? 14 : 26;
  const TOTAL_PETALS = isMobile ? 5 : 10;

  const particles = [];

  // Deep Background & Midground: Soft Gold Sparkles (Bokeh)
  for (let i = 0; i < TOTAL_BOKEH; i++) {
    particles.push({
      type: "bokeh",
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 3.5 + 1.2,
      baseAlpha: Math.random() * 0.45 + 0.15,
      alpha: 0.2,
      pulseSpeed: Math.random() * 0.02 + 0.008,
      pulsePhase: Math.random() * Math.PI * 2,
      speedY: -(Math.random() * 0.35 + 0.1),
      speedX: (Math.random() - 0.5) * 0.25,
      glowRadius: Math.random() * 12 + 6
    });
  }

  // Foreground: A few delicate pale rose petals (Depth of field)
  for (let i = 0; i < TOTAL_PETALS; i++) {
    const depth = Math.random(); // 0 to 1 (near to far)
    particles.push({
      type: "petal",
      x: Math.random() * width,
      y: Math.random() * height,
      size: (1 - depth * 0.4) * (Math.random() * 5 + 8),
      speedY: (1 - depth * 0.3) * (Math.random() * 0.55 + 0.3),
      speedX: (Math.random() - 0.5) * 0.35,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.016,
      sway: Math.random() * Math.PI * 2,
      swaySpeed: Math.random() * 0.015 + 0.006,
      opacity: (1 - depth * 0.4) * (Math.random() * 0.32 + 0.25),
      depth: depth
    });
  }

  let isTabActive = true;
  document.addEventListener("visibilitychange", () => {
    isTabActive = !document.hidden;
    if (isTabActive) render();
  });

  function render() {
    if (!isTabActive) return;

    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      if (p.type === "bokeh") {
        p.y += p.speedY;
        p.x += p.speedX;
        p.pulsePhase += p.pulseSpeed;
        p.alpha = p.baseAlpha + Math.sin(p.pulsePhase) * 0.15;

        if (p.y < -20) {
          p.y = height + 20;
          p.x = Math.random() * width;
        }

        // Draw soft golden bokeh glow
        const gradient = ctx.createRadialGradient(
          p.x,
          p.y,
          0,
          p.x,
          p.y,
          p.glowRadius
        );
        gradient.addColorStop(0, `rgba(232, 210, 152, ${Math.max(0, p.alpha)})`);
        gradient.addColorStop(0.4, `rgba(201, 162, 77, ${Math.max(0, p.alpha * 0.6)})`);
        gradient.addColorStop(1, "rgba(201, 162, 77, 0)");

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.glowRadius, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.type === "petal") {
        p.y += p.speedY;
        p.sway += p.swaySpeed;
        p.x += Math.sin(p.sway) * 0.55 + p.speedX;
        p.rotation += p.rotationSpeed;

        if (p.y > height + 25) {
          p.y = -25;
          p.x = Math.random() * width;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        // Organic curved pale rose petal
        ctx.fillStyle = `rgba(216, 158, 168, ${p.opacity})`;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.62, Math.PI / 4, 0, Math.PI * 2);
        ctx.fill();

        // Subtle gold petal vein highlight
        ctx.strokeStyle = `rgba(201, 162, 77, ${p.opacity * 0.3})`;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(-p.size * 0.5, 0);
        ctx.lineTo(p.size * 0.5, 0);
        ctx.stroke();

        ctx.restore();
      }
    }

    requestAnimationFrame(render);
  }

  render();
}

/* ==========================================================================
   4. ENVELOPE INTERACTION & SPARKLE BURST & TRANSITION FLOW
   ========================================================================== */
function initEnvelopeInteraction() {
  const envelopeWrapper = document.getElementById("envelope-element");
  const landingScreen = document.getElementById("envelope-screen");
  const invitationMain = document.getElementById("invitation-main");
  const waxSealBtn = document.getElementById("wax-seal-btn");
  const tapInstruction = document.getElementById("tap-instruction");
  const transitionLoader = document.getElementById("transition-loader");

  if (!envelopeWrapper || !invitationMain) return;

  let hasOpened = false;

  const triggerOpen = (event) => {
    if (hasOpened) return;
    hasOpened = true;

    // 1. Play background music (safely triggered by this user click gesture)
    playMusic();

    // 2. Trigger Sparkle Burst from the Wax Seal center
    const rect = waxSealBtn ? waxSealBtn.getBoundingClientRect() : envelopeWrapper.getBoundingClientRect();
    const originX = rect.left + rect.width / 2;
    const originY = rect.top + rect.height / 2;
    spawnSparkleBurst(originX, originY);

    // 3. Animate 3D envelope opening
    envelopeWrapper.classList.add("is-opening");
    if (tapInstruction) tapInstruction.style.opacity = "0";

    // 4. Show transition loader only in the final 400ms before invitation reveal,
    //    so it does NOT cover the envelope animation (flap + card rise happen 0–2.35s).
    if (transitionLoader) {
      setTimeout(() => {
        transitionLoader.classList.remove("is-hidden");
        transitionLoader.classList.add("is-active");
      }, 2200);
    }

    // 5. Reveal the main invitation section AFTER the card has fully risen (~2.5s)
    setTimeout(() => {
      invitationMain.classList.remove("is-hidden");
      invitationMain.setAttribute("aria-hidden", "false");

      if (transitionLoader) {
        transitionLoader.classList.remove("is-active");
        setTimeout(() => transitionLoader.classList.add("is-hidden"), 400);
      }

      // Add is-visible on next frame so CSS transition actually fires
      requestAnimationFrame(() => invitationMain.classList.add("is-visible"));

      // Trigger the single-play Pixel Reveal on the parchment card!
      triggerPixelReveal();

      // Unlock page scrolling now that the invitation is visible
      document.body.classList.remove("is-locked");
      window.scrollTo(0, 0);
      if (history.scrollRestoration) {
        history.scrollRestoration = "manual";
      }

      // Cleanly fade out and remove landing envelope from layout
      if (landingScreen) {
        landingScreen.classList.add("fade-out");
        landingScreen.setAttribute("aria-hidden", "true");
        setTimeout(() => {
          landingScreen.style.display = "none";
        }, 700);
      }
    }, 2600);
  };

  // Click & keyboard handlers
  envelopeWrapper.addEventListener("click", triggerOpen);

  // FIX: only attach if the seal button exists, otherwise the script crashes here
  if (waxSealBtn) {
    waxSealBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      triggerOpen(e);
    });
  }

  envelopeWrapper.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      triggerOpen(e);
    }
  });
}

/**
 * Spawns 20 radiant golden sparkles radiating from the wax seal
 */
function spawnSparkleBurst(x, y) {
  const count = 22;
  for (let i = 0; i < count; i++) {
    const particle = document.createElement("div");
    particle.className = "seal-sparkle-particle";
    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;

    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const distance = Math.random() * 80 + 50;
    const tx = Math.cos(angle) * distance;
    const ty = Math.sin(angle) * distance;

    particle.style.setProperty("--tx", `${tx}px`);
    particle.style.setProperty("--ty", `${ty}px`);

    document.body.appendChild(particle);
    setTimeout(() => particle.remove(), 1000);
  }
}

/* ==========================================================================
   5. PIXEL REVEAL FOR CONTENT (Mosaic-to-sharp resolution, plays once)
   ========================================================================== */
function triggerPixelReveal() {
  const card = document.getElementById("invitation-card");
  const grid = document.getElementById("pixel-mosaic-grid");
  if (!card || !grid) return;

  // Respect reduced motion
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    grid.style.display = "none";
    return;
  }

  // Populate mosaic grid tiles (10 cols x 8 rows = 80 blocks)
  grid.innerHTML = "";
  const totalTiles = 80;
  const tiles = [];

  for (let i = 0; i < totalTiles; i++) {
    const tile = document.createElement("div");
    tile.className = "pixel-tile";
    grid.appendChild(tile);
    tiles.push(tile);
  }

  // Start with heavy pixelation/blur
  card.classList.add("pixelate-start");

  // Step 1: Staggered mosaic tile dissolve (randomized wave)
  setTimeout(() => {
    // Shuffle indices for organic pixel dissipation
    const indices = Array.from({ length: totalTiles }, (_, i) => i).sort(
      () => Math.random() - 0.5
    );

    indices.forEach((index, idx) => {
      setTimeout(() => {
        if (tiles[index]) {
          tiles[index].classList.add("is-cleared");
        }
      }, idx * 12);
    });

    // Step 2: Step filter to medium blur
    setTimeout(() => {
      card.classList.remove("pixelate-start");
      card.classList.add("pixelate-mid");
    }, 450);

    // Step 3: Crystal clear resolution
    setTimeout(() => {
      card.classList.remove("pixelate-mid");
      card.classList.add("pixelate-clear");

      // Step 4: Remove mosaic grid completely so DOM is clean
      setTimeout(() => {
        grid.style.display = "none";
      }, 600);
    }, 900);
  }, 200);
}

/* ==========================================================================
   6. LIVE COUNTDOWN TIMER (Days, Hours, Minutes, Seconds)
   ========================================================================== */
function initCountdownTimer() {
  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minutesEl = document.getElementById("minutes");
  const secondsEl = document.getElementById("seconds");
  const countdownGrid = document.getElementById("countdown-timer");
  const completedNotice = document.getElementById("countdown-completed");

  if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

  const targetDate = new Date(WEDDING_CONFIG.weddingEvent.dateISO).getTime();

  function update() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance <= 0) {
      if (countdownGrid) countdownGrid.classList.add("is-hidden");
      if (completedNotice) completedNotice.classList.remove("is-hidden");
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    setWithAnimation(daysEl, days);
    setWithAnimation(hoursEl, hours);
    setWithAnimation(minutesEl, minutes);
    setWithAnimation(secondsEl, seconds);
  }

  function setWithAnimation(element, value) {
    const formatted = String(value).padStart(2, "0");
    if (element.textContent !== formatted) {
      element.style.transform = "translateY(-6px)";
      element.style.opacity = "0.3";
      setTimeout(() => {
        element.textContent = formatted;
        element.style.transform = "translateY(0)";
        element.style.opacity = "1";
      }, 120);
    }
  }

  update();
  setInterval(update, 1000);
}

/* ==========================================================================
   7. SCROLL REVEAL ANIMATIONS (Intersection Observer)
   ========================================================================== */
function initScrollAnimations() {
  const elements = document.querySelectorAll(".fade-in-scroll");
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  elements.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   8. TAP RIPPLE EFFECT (Mobile & Click Micro-interaction)
   ========================================================================== */
function initTapRipples() {
  const targets = document.querySelectorAll(".luxury-btn, .music-toggle, .countdown-card");
  targets.forEach((target) => {
    target.addEventListener("pointerdown", (e) => {
      const rect = target.getBoundingClientRect();
      const ripple = document.createElement("span");
      ripple.className = "tap-ripple";

      const size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;

      target.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });
}

/* ==========================================================================
   9. AUDIO CONTROLLER & SYNTHETIC HARP FALLBACK
   ========================================================================== */
let audioCtx = null;
let synthInterval = null;
let isSyntheticPlaying = false;

function initAudioPlayer() {
  const audio = document.getElementById("bg-music");
  const musicBtn = document.getElementById("music-btn");
  const musicLabel = document.getElementById("music-status-text");

  if (!musicBtn) return;

  const isMuted = localStorage.getItem(WEDDING_CONFIG.audio.storageKey) === "true";

  musicBtn.addEventListener("click", () => {
    if (isPlayingAudio()) {
      pauseMusic();
      localStorage.setItem(WEDDING_CONFIG.audio.storageKey, "true");
    } else {
      playMusic();
      localStorage.setItem(WEDDING_CONFIG.audio.storageKey, "false");
    }
  });

  if (!isMuted) {
    musicLabel.textContent = "Play Music";
  } else {
    musicLabel.textContent = "Play Music";
  }
}

function isPlayingAudio() {
  const audio = document.getElementById("bg-music");
  return (audio && !audio.paused && !audio.muted) || isSyntheticPlaying;
}

function playMusic() {
  const audio = document.getElementById("bg-music");
  const musicBtn = document.getElementById("music-btn");
  const musicLabel = document.getElementById("music-status-text");

  if (!audio) return;

  audio.muted = false;
  const playPromise = audio.play();

  if (playPromise !== undefined) {
    playPromise
      .then(() => {
        if (musicBtn) musicBtn.classList.add("is-playing");
        if (musicLabel) musicLabel.textContent = "Pause";
      })
      .catch((error) => {
        console.info(
          "Custom MP3 not yet found; activating Web Audio gentle acoustic harp ambiance.",
          error
        );
        startSyntheticAmbiance();
        if (musicBtn) musicBtn.classList.add("is-playing");
        if (musicLabel) musicLabel.textContent = "Pause";
      });
  }
}

function pauseMusic() {
  const audio = document.getElementById("bg-music");
  const musicBtn = document.getElementById("music-btn");
  const musicLabel = document.getElementById("music-status-text");

  if (audio) audio.pause();
  stopSyntheticAmbiance();

  if (musicBtn) musicBtn.classList.remove("is-playing");
  if (musicLabel) musicLabel.textContent = "Play Music";
}

function startSyntheticAmbiance() {
  if (isSyntheticPlaying) return;
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!audioCtx) audioCtx = new AudioContext();
    if (audioCtx.state === "suspended") audioCtx.resume();

    isSyntheticPlaying = true;
    const notes = [261.63, 329.63, 392.0, 493.88, 523.25, 587.33, 659.25];
    let noteIndex = 0;

    const playChime = () => {
      if (!isSyntheticPlaying || !audioCtx) return;

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = "sine";
      const freq = notes[noteIndex % notes.length];
      noteIndex++;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

      gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.04, audioCtx.currentTime + 0.3);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 3.2);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start();
      osc.stop(audioCtx.currentTime + 3.3);
    };

    playChime();
    synthInterval = setInterval(playChime, 1800);
  } catch (err) {
    console.warn("Web Audio not supported or blocked", err);
  }
}

function stopSyntheticAmbiance() {
  isSyntheticPlaying = false;
  if (synthInterval) {
    clearInterval(synthInterval);
    synthInterval = null;
  }
}
