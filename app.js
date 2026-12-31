/**
 * ============================================================================
 * ĐÓN TẾT 2027 — HỘI BẠN THÂN
 * Main Application Logic:
 * - Multi-layer Snowfall Engine (Snow / Sparkle / Blossom Petals)
 * - Glossy Iridescent Water-Bubble Curtain Page Transition
 * - Page 1: Interactive Piggy Bank Shake + Random Gift + New Year 2027 Wishes
 * - Page 2: 2x2 3D-Flip Lucky Envelope Grid + Deck/Skin Switcher + Shuffle
 * - Page 3: Swipeable Stacked Polaroid Deck + 3-Way Mood Switcher + Picked Tray
 * - Page 4: Perforated Boarding Pass Ticket + Day/Night Theme + Dress-code + Stamp
 * ============================================================================
 */

(function () {
  "use strict";

  const CONFIG = window.TET_CONFIG;
  if (!CONFIG) {
    console.error("Không tìm thấy window.TET_CONFIG từ config.js");
    return;
  }

  // ==========================================================================
  // APPLICATION STATE
  // ==========================================================================
  const state = {
    currentPage: 1,
    isTransitioning: false,
    atmosphereIndex: 0,

    // Page 1: Piggy Bank
    shakes: 0,
    wonGift: null,
    wishIndex: 0,

    // Page 2: Lucky Envelopes
    lixiModeIndex: 0,
    lixiOrders: {}, // { modeId: [shuffled envelope objects] }
    pickedLixi: null,

    // Page 3: Polaroid Menu Deck
    moodIndex: 0,
    moodCardIndexes: {}, // { moodId: activeIndex }
    pickedMenuItems: new Map(), // id -> { id, title, tag }

    // Page 4: Cute Photo Gallery (Scrapbook / Spotlight / Photobooth)
    galleryMode: "scrapbook",
    photoLikes: {}, // { photoId: { count, liked } }
    spotlightIndex: 0,
    spotlightTimer: null,
    lightboxIndex: -1,
    boothThemeIndex: 0,
    boothSlots: [0, 1, 3, 5],
    avatarGreetIndex: 0,

    // Page 5: Boarding Pass Ticket
    timeSlotIndex: 0,
    dressIndex: 0,
    itineraryOpen: false,
    ticketStamped: false,
  };

  const TOTAL_PAGES = 5;

  // ==========================================================================
  // HELPERS
  // ==========================================================================
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  let toastTimer = null;
  function showToast(msg) {
    const el = $("#cute-toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2300);
  }

  // Cute pastel fallback image if a user-edited config path fails to load
  function makeFallbackSvg(label) {
    const safeLabel = String(label || "Ảnh Tết 2027")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .slice(0, 26);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="320" viewBox="0 0 400 320">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FFE6EE"/>
          <stop offset="100%" stop-color="#FFF4DC"/>
        </linearGradient>
      </defs>
      <rect width="400" height="320" rx="24" fill="url(#g)"/>
      <circle cx="200" cy="128" r="42" fill="#FFF" opacity="0.85"/>
      <circle cx="187" cy="122" r="5" fill="#C9184A"/>
      <circle cx="213" cy="122" r="5" fill="#C9184A"/>
      <path d="M188 138 Q200 150 212 138" fill="none" stroke="#C9184A" stroke-width="4" stroke-linecap="round"/>
      <text x="200" y="210" text-anchor="middle" font-family="Quicksand, sans-serif" font-size="20" font-weight="700" fill="#8C2948">${safeLabel}</text>
      <text x="200" y="238" text-anchor="middle" font-family="Quicksand, sans-serif" font-size="13" fill="#A06B7B">Chỉnh đường dẫn ảnh trong config.js</text>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  function setSafeImage(imgEl, src, altText) {
    if (!imgEl) return;
    imgEl.alt = altText || "";
    imgEl.onerror = function () {
      imgEl.onerror = null;
      imgEl.src = makeFallbackSvg(altText);
    };
    imgEl.src = src;
  }

  function fireConfetti(options = {}) {
    if (typeof window.confetti !== "function") return;
    window.confetti({
      particleCount: 55,
      spread: 68,
      origin: { y: 0.62 },
      colors: ["#ff7aa2", "#ffd166", "#9bf6ff", "#c9184a", "#a0e8af", "#ffffff"],
      ...options,
    });
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // Gentle procedural Web Audio cute chimes (no external audio files required)
  const CuteAudio = (() => {
    let ctx = null;
    function getCtx() {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!ctx) ctx = new AudioCtx();
      if (ctx.state === "suspended") ctx.resume().catch(() => {});
      return ctx;
    }

    function tone(freq, startOffset, duration, type = "sine", gainPeak = 0.06, endFreq = null) {
      try {
        const ac = getCtx();
        if (!ac) return;
        const now = ac.currentTime + startOffset;
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);
        if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(gainPeak, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
        osc.connect(gain);
        gain.connect(ac.destination);
        osc.start(now);
        osc.stop(now + duration + 0.02);
      } catch (_) {}
    }

    return {
      tap(step = 1) {
        tone(420 + step * 55, 0, 0.13, "triangle", 0.065, 520 + step * 65);
      },
      celebrate() {
        [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
          tone(f, idx * 0.065, 0.28, "triangle", 0.055);
        });
      },
      bubbles() {
        [340, 480, 620, 790].forEach((f, idx) => {
          tone(f, idx * 0.055, 0.14, "sine", 0.04, f * 1.45);
        });
      },
      flip() {
        tone(580, 0, 0.12, "sine", 0.05, 860);
      },
      stamp() {
        tone(175, 0, 0.14, "triangle", 0.09, 75);
        tone(660, 0.07, 0.22, "sine", 0.05, 880);
      },
    };
  })();

  // ==========================================================================
  // 1. MULTI-LAYER FALLING SNOW ENGINE
  // ==========================================================================
  const SnowEngine = (() => {
    const canvas = $("#snow-canvas");
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let particles = [];
    let mode = "snow";
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function spawnParticle(randomY = false) {
      const depth = Math.random(); // 0 = far, 1 = close
      const isCrystal = Math.random() < 0.34;
      const isPetal = mode === "petals" && Math.random() < 0.45;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -18 - Math.random() * 40,
        r: isPetal ? 5 + depth * 5 : 2.2 + depth * 4.4,
        speedY: 0.48 + depth * 1.15,
        swayAmp: 0.35 + Math.random() * 0.85,
        swayFreq: 0.008 + Math.random() * 0.015,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.025,
        opacity: 0.4 + depth * 0.52,
        isCrystal,
        isPetal,
        petalHue: Math.random() < 0.5 ? "#ffb3c6" : "#ffd6e0",
      };
    }

    function setAtmosphere(atmo) {
      mode = atmo.snowMode || "snow";
      const targetCount = atmo.particleCount || 52;
      particles = [];
      for (let i = 0; i < targetCount; i++) {
        particles.push(spawnParticle(true));
      }
    }

    function drawCrystal(p) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.strokeStyle =
        mode === "sparkle"
          ? `rgba(146, 178, 232, ${p.opacity})`
          : `rgba(148, 194, 218, ${p.opacity * 0.85})`;
      ctx.lineWidth = 1.25;
      ctx.lineCap = "round";
      const arm = p.r * 1.35;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.moveTo(-arm, 0);
        ctx.lineTo(arm, 0);
        ctx.stroke();
        ctx.rotate(Math.PI / 3);
      }
      ctx.restore();
    }

    function drawPetal(p) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = p.opacity * 0.9;
      ctx.fillStyle = p.petalHue;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.r * 1.1, p.r * 0.62, 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function drawSnowball(p) {
      ctx.save();
      ctx.globalAlpha = p.opacity;
      const grad = ctx.createRadialGradient(p.x, p.y, 0.5, p.x, p.y, p.r);
      if (mode === "sparkle") {
        grad.addColorStop(0, "rgba(255, 252, 230, 0.98)");
        grad.addColorStop(0.55, "rgba(195, 224, 255, 0.72)");
        grad.addColorStop(1, "rgba(195, 224, 255, 0)");
      } else {
        grad.addColorStop(0, "rgba(255, 255, 255, 0.98)");
        grad.addColorStop(0.6, "rgba(204, 232, 246, 0.68)");
        grad.addColorStop(1, "rgba(204, 232, 246, 0)");
      }
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    let tick = 0;
    let lastTime = performance.now();
    function frame(now) {
      const dt = Math.min(0.05, Math.max(0.004, (now - lastTime) / 1000));
      lastTime = now;
      const step = dt * 60;
      tick += step;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y += p.speedY * step;
        p.x += Math.sin(tick * p.swayFreq + p.phase) * p.swayAmp * step;
        p.rot += p.rotSpeed * step;

        if (p.y > height + 24 || p.x < -30 || p.x > width + 30) {
          particles[i] = spawnParticle(false);
          continue;
        }

        if (p.isPetal) {
          drawPetal(p);
        } else if (p.isCrystal) {
          drawCrystal(p);
        } else {
          drawSnowball(p);
        }
      }
      requestAnimationFrame(frame);
    }

    function init() {
      resize();
      window.addEventListener("resize", resize);
      setAtmosphere(CONFIG.atmospheres[0]);
      requestAnimationFrame(frame);
    }

    return { init, setAtmosphere };
  })();

  // ==========================================================================
  // 2. IRIDESCENT WATER-BUBBLE CURTAIN PAGE TRANSITION
  // ==========================================================================
  const BubbleTransition = (() => {
    const canvas = $("#bubble-canvas");
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = null;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    window.addEventListener("resize", resize);
    resize();

    function play(onSwapMidpoint, onComplete) {
      if (rafId) cancelAnimationFrame(rafId);
      resize();
      canvas.classList.add("active");

      const totalDuration = 760; // Snappy & silky liquid feel
      const swapTime = 300;
      let swapped = false;

      // Pastel water-bubble palette (iridescent aqua, pearl pink, lavender dew)
      const tints = [
        { rim: "rgba(130, 224, 255, 0.88)", glow: "rgba(218, 248, 255, 0.42)", sec: "rgba(255, 178, 212, 0.65)" },
        { rim: "rgba(255, 172, 206, 0.84)", glow: "rgba(255, 232, 244, 0.42)", sec: "rgba(155, 232, 255, 0.65)" },
        { rim: "rgba(165, 240, 225, 0.84)", glow: "rgba(228, 255, 248, 0.4)", sec: "rgba(255, 214, 176, 0.6)" },
        { rim: "rgba(194, 184, 255, 0.84)", glow: "rgba(238, 235, 255, 0.4)", sec: "rgba(150, 232, 255, 0.62)" },
      ];

      // Build lush dense rising cluster of iridescent water bubbles
      const bubbleCount = Math.min(96, Math.max(66, Math.floor(width / 7)));
      const bubbles = [];
      const pops = [];

      for (let i = 0; i < bubbleCount; i++) {
        const r = 14 + Math.pow(Math.random(), 1.3) * 64;
        const startY = height + r + Math.random() * (height * 0.48);
        const speed = (height * 1.9 + Math.random() * height * 0.85) / (totalDuration / 1000);
        const tint = tints[i % tints.length];
        bubbles.push({
          x: Math.random() * (width + 60) - 30,
          y: startY,
          r,
          speed,
          wobbleAmp: 10 + Math.random() * 24,
          wobbleFreq: 5 + Math.random() * 6,
          phase: Math.random() * Math.PI * 2,
          tint,
          popAtY: Math.random() < 0.42 ? height * (0.06 + Math.random() * 0.36) : -200,
          popped: false,
        });
      }

      const startTime = performance.now();
      let lastFrameTime = startTime;

      function drawBubble(b, tSec) {
        const x = b.x + Math.sin(tSec * b.wobbleFreq + b.phase) * b.wobbleAmp;
        const y = b.y;
        const wobbleSquash = 1 + Math.sin(tSec * 12 + b.phase) * 0.045;

        ctx.save();
        ctx.translate(x, y);
        ctx.scale(wobbleSquash, 1 / wobbleSquash);

        // Translucent glassy water body
        const bodyGrad = ctx.createRadialGradient(-b.r * 0.28, -b.r * 0.28, b.r * 0.1, 0, 0, b.r);
        bodyGrad.addColorStop(0, "rgba(255, 255, 255, 0.72)");
        bodyGrad.addColorStop(0.45, b.tint.glow);
        bodyGrad.addColorStop(0.84, "rgba(255, 255, 255, 0.18)");
        bodyGrad.addColorStop(1, b.tint.rim);

        ctx.beginPath();
        ctx.arc(0, 0, b.r, 0, Math.PI * 2);
        ctx.fillStyle = bodyGrad;
        ctx.fill();

        // Crisp pearlescent outer rim
        ctx.lineWidth = Math.max(1.2, b.r * 0.042);
        ctx.strokeStyle = "rgba(255, 255, 255, 0.88)";
        ctx.stroke();

        // Chromatic secondary lower-right rim reflection
        ctx.beginPath();
        ctx.arc(0, 0, b.r * 0.88, 0.25, 1.35);
        ctx.lineWidth = Math.max(1.5, b.r * 0.07);
        ctx.lineCap = "round";
        ctx.strokeStyle = b.tint.sec;
        ctx.stroke();

        // Upper-left glossy specular crescent
        ctx.beginPath();
        ctx.arc(0, 0, b.r * 0.72, -2.55, -1.78);
        ctx.lineWidth = Math.max(2, b.r * 0.12);
        ctx.lineCap = "round";
        ctx.strokeStyle = "rgba(255, 255, 255, 0.92)";
        ctx.stroke();

        // Tiny bright dot specular highlight
        ctx.beginPath();
        ctx.arc(-b.r * 0.36, -b.r * 0.56, Math.max(1.8, b.r * 0.08), 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 255, 255, 0.95)";
        ctx.fill();

        ctx.restore();
      }

      function spawnPop(x, y, r, color) {
        const droplets = [];
        const count = 7;
        for (let i = 0; i < count; i++) {
          const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
          droplets.push({
            angle,
            dist: r * 0.55,
            speed: 55 + Math.random() * 65,
            size: 2.2 + Math.random() * 2.8,
          });
        }
        pops.push({ x, y, r, color, born: performance.now(), droplets });
      }

      function tick(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / totalDuration, 1);
        const dt = Math.min(0.05, Math.max(0.004, (now - lastFrameTime) / 1000));
        lastFrameTime = now;
        const tSec = elapsed / 1000;

        ctx.clearRect(0, 0, width, height);

        // Soft translucent pearlescent aqua-blush wave veil sweeping up
        const waveAlpha = Math.sin(progress * Math.PI) * 0.52;
        if (waveAlpha > 0.01) {
          const bandY = height * (1.15 - progress * 1.35);
          const waveGrad = ctx.createLinearGradient(0, bandY - height * 0.45, 0, bandY + height * 0.45);
          waveGrad.addColorStop(0, "rgba(224, 248, 255, 0)");
          waveGrad.addColorStop(0.35, `rgba(222, 247, 255, ${waveAlpha})`);
          waveGrad.addColorStop(0.62, `rgba(255, 232, 242, ${waveAlpha})`);
          waveGrad.addColorStop(1, "rgba(255, 232, 242, 0)");
          ctx.fillStyle = waveGrad;
          ctx.fillRect(0, 0, width, height);
        }

        // Trigger underlying page swap right when bubble density peaks
        if (!swapped && elapsed >= swapTime) {
          swapped = true;
          if (typeof onSwapMidpoint === "function") onSwapMidpoint();
        }

        // Update & render bubbles
        for (let i = 0; i < bubbles.length; i++) {
          const b = bubbles[i];
          if (b.popped) continue;
          b.y -= b.speed * dt;

          if (b.y <= b.popAtY && progress > 0.42) {
            b.popped = true;
            const curX = b.x + Math.sin(tSec * b.wobbleFreq + b.phase) * b.wobbleAmp;
            spawnPop(curX, b.y, b.r, b.tint.rim);
            continue;
          }

          if (b.y + b.r > -20 && b.y - b.r < height + 30) {
            drawBubble(b, tSec);
          }
        }

        // Render glistening pop splash rings & micro-droplets
        for (let i = pops.length - 1; i >= 0; i--) {
          const p = pops[i];
          const age = (now - p.born) / 260;
          if (age >= 1) {
            pops.splice(i, 1);
            continue;
          }
          const alpha = 1 - age;
          ctx.save();
          ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.85})`;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * (0.95 + age * 0.5), 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = p.color;
          ctx.globalAlpha = alpha;
          for (const d of p.droplets) {
            const dist = d.dist + d.speed * age * 0.55;
            const dx = p.x + Math.cos(d.angle) * dist;
            const dy = p.y + Math.sin(d.angle) * dist;
            ctx.beginPath();
            ctx.arc(dx, dy, d.size * (1 - age * 0.4), 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }

        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          ctx.clearRect(0, 0, width, height);
          canvas.classList.remove("active");
          rafId = null;
          if (typeof onComplete === "function") onComplete();
        }
      }

      rafId = requestAnimationFrame(tick);
    }

    return { play };
  })();

  // ==========================================================================
  // 3. TOP BAR & NAVIGATION CONTROLLER
  // ==========================================================================
  function updateTopBar() {
    const leftBadge = $("#top-left-badge");
    const leftIconUse = $("#top-left-icon use");
    const leftText = $("#top-left-text");
    const counter = $("#page-counter");

    counter.textContent = `Trang ${state.currentPage}/${TOTAL_PAGES}`;
    leftBadge.classList.remove("is-clickable", "font-text");

    if (state.currentPage === 1) {
      leftIconUse.setAttribute("href", "#ico-blossom");
      leftText.textContent = CONFIG.meta.dateBadge;
    } else if (state.currentPage === 2) {
      leftIconUse.setAttribute("href", "#ico-lixi");
      leftText.textContent = CONFIG.lixiPage.badgeText;
    } else if (state.currentPage === 3) {
      leftIconUse.setAttribute("href", "#ico-boba");
      leftText.textContent = `Đã chọn: ${state.pickedMenuItems.size} kèo`;
      leftBadge.classList.add("is-clickable", "font-text");
    } else if (state.currentPage === 4) {
      leftIconUse.setAttribute("href", "#ico-camera");
      leftText.textContent = CONFIG.galleryPage ? CONFIG.galleryPage.badgeText : "Album Xinh ♡";
      leftBadge.classList.add("font-text");
    } else {
      leftIconUse.setAttribute("href", "#ico-ticket");
      leftText.textContent = CONFIG.ticketPage.badgeText;
      leftBadge.classList.add("font-text");
    }
  }

  function updateBottomNav(pageNum) {
    const items = $$(".nav-item");
    items.forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.target) === pageNum);
    });
    const pill = $("#nav-active-pill");
    if (pill) {
      pill.style.transform = `translateX(${(pageNum - 1) * 100}%)`;
    }
  }

  function navigateToPage(targetPage) {
    const pageNum = Number(targetPage);
    if (pageNum === state.currentPage || state.isTransitioning) return;
    state.isTransitioning = true;

    // Close picked tray & music popover if open
    const tray = $("#picked-tray");
    if (tray) tray.classList.add("hidden");
    const musicPopover = $("#music-popover");
    const musicBtn = $("#music-menu-btn");
    if (musicPopover) musicPopover.classList.add("hidden");
    if (musicBtn) {
      musicBtn.classList.remove("is-open");
      musicBtn.setAttribute("aria-expanded", "false");
    }

    CuteAudio.bubbles();
    BubbleTransition.play(
      () => {
        // Swap visible page cleanly behind the rising iridescent bubbles
        $$(".page-view").forEach((sec) => {
          sec.classList.toggle("active", Number(sec.dataset.page) === pageNum);
        });
        state.currentPage = pageNum;
        updateTopBar();
        updateBottomNav(pageNum);

        if (pageNum !== 4) {
          stopSpotlightAutoplay();
        }
        if (pageNum === 5) {
          syncTicketLoot();
        }
        window.scrollTo({ top: 0, behavior: "instant" });
      },
      () => {
        state.isTransitioning = false;
      }
    );
  }

  function initGlobalNavigation() {
    document.title = CONFIG.meta.pageTitle;

    $$(".nav-item").forEach((btn) => {
      btn.addEventListener("click", () => navigateToPage(btn.dataset.target));
    });

    // Top-left badge on Page 3 toggles the Picked Menu Review Tray
    $("#top-left-badge").addEventListener("click", () => {
      if (state.currentPage === 3) {
        togglePickedTray();
      }
    });

    // Top-right Snowflake Charm cycles Cute Background & Snow Atmosphere
    $("#atmosphere-btn").addEventListener("click", () => {
      state.atmosphereIndex = (state.atmosphereIndex + 1) % CONFIG.atmospheres.length;
      const atmo = CONFIG.atmospheres[state.atmosphereIndex];
      document.body.dataset.atmosphere = atmo.id;
      SnowEngine.setAtmosphere(atmo);
      showToast(atmo.toast);
    });

    updateTopBar();
    updateBottomNav(1);
  }

  // ==========================================================================
  // 4. PAGE 1: INTERACTIVE PIGGY BANK SHAKE + RANDOM GIFT + NEW YEAR WISH
  // ==========================================================================
  function spawnPiggySparks() {
    const container = $("#tap-sparks");
    if (!container) return;
    const colors = ["#ff7aa2", "#ffd166", "#8ce4ff", "#ffb3c6", "#c9184a"];
    for (let i = 0; i < 7; i++) {
      const dot = document.createElement("span");
      dot.className = "mini-spark";
      const angle = (Math.PI * 2 * i) / 7 + (Math.random() - 0.5) * 0.5;
      const dist = 62 + Math.random() * 54;
      dot.style.background = colors[i % colors.length];
      dot.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
      dot.style.setProperty("--dy", `${Math.sin(angle) * dist - 14}px`);
      container.appendChild(dot);
      setTimeout(() => dot.remove(), 720);
    }
  }

  function animatePiggyShake(intensity) {
    const box = $("#piggy-img-box");
    if (!box) return;
    if (window.gsap) {
      const deg = 6 + intensity * 2.5;
      window.gsap.killTweensOf(box);
      window.gsap.fromTo(
        box,
        { rotation: 0, scale: 1 },
        {
          keyframes: [
            { rotation: -deg, scale: 1.07, duration: 0.08 },
            { rotation: deg, scale: 1.04, duration: 0.09 },
            { rotation: -deg * 0.65, scale: 1.03, duration: 0.08 },
            { rotation: deg * 0.4, scale: 1.01, duration: 0.07 },
            { rotation: 0, scale: 1, duration: 0.09 },
          ],
          ease: "power2.out",
        }
      );
    } else {
      box.classList.remove("piggy-wobble");
      void box.offsetWidth;
      box.classList.add("piggy-wobble");
    }
  }

  function pickRandomGift() {
    const gifts = CONFIG.piggyPage.gifts;
    if (!gifts.length) return null;
    if (gifts.length === 1) return gifts[0];
    let candidate = gifts[Math.floor(Math.random() * gifts.length)];
    let guard = 0;
    while (state.wonGift && candidate.id === state.wonGift.id && guard < 8) {
      candidate = gifts[Math.floor(Math.random() * gifts.length)];
      guard++;
    }
    return candidate;
  }

  function revealPiggyGift() {
    const gift = pickRandomGift();
    state.wonGift = gift;
    state.wishIndex = Math.floor(Math.random() * CONFIG.piggyPage.newYearWishes.length);

    if (gift) {
      $("#gift-tag").textContent = gift.tag;
      $("#gift-name").textContent = gift.name;
      $("#gift-desc").textContent = gift.description;
      $("#gift-voucher").textContent = gift.voucherNote;
      setSafeImage($("#gift-img"), gift.image, gift.name);
    }

    $("#wish-text").textContent = CONFIG.piggyPage.newYearWishes[state.wishIndex];

    // Celebratory pastel burst
    fireConfetti({ particleCount: 75, spread: 80, origin: { y: 0.54 } });
    setTimeout(() => {
      fireConfetti({ particleCount: 45, angle: 60, spread: 55, origin: { x: 0.15, y: 0.6 } });
      fireConfetti({ particleCount: 45, angle: 120, spread: 55, origin: { x: 0.85, y: 0.6 } });
    }, 180);

    $("#piggy-stage-card").classList.add("hidden");
    const revealCard = $("#gift-reveal-card");
    revealCard.classList.remove("hidden");

    if (window.gsap) {
      window.gsap.fromTo(
        revealCard,
        { opacity: 0, scale: 0.88, y: 20 },
        { opacity: 1, scale: 1, y: 0, duration: 0.52, ease: "back.out(1.6)" }
      );
    }

    syncTicketLoot();
  }

  function resetPiggyStage() {
    state.shakes = 0;
    const max = CONFIG.piggyPage.maxShakes;
    $("#shake-counter").textContent = `0 / ${max}`;
    $("#shake-progress").style.width = "0%";
    $("#crack-overlay").setAttribute("class", "crack-overlay");
    $("#piggy-speech").textContent =
      "Nhấn vào bé heo đi cậu ơi, có quà bí mật bên trong nè!";
    $("#gift-reveal-card").classList.add("hidden");
    const stageCard = $("#piggy-stage-card");
    stageCard.classList.remove("hidden");
    if (window.gsap) {
      window.gsap.fromTo(
        stageCard,
        { opacity: 0, scale: 0.94 },
        { opacity: 1, scale: 1, duration: 0.38, ease: "back.out(1.4)" }
      );
    }
  }

  function handlePiggyTap() {
    const max = CONFIG.piggyPage.maxShakes;
    if (state.shakes >= max) return;

    state.shakes += 1;
    const pct = Math.min(100, (state.shakes / max) * 100);
    $("#shake-counter").textContent = `${state.shakes} / ${max}`;
    $("#shake-progress").style.width = `${pct}%`;

    const msgs = CONFIG.piggyPage.tapMessages;
    const msg = msgs[Math.min(state.shakes - 1, msgs.length - 1)];
    $("#piggy-speech").textContent = msg;

    const crackEl = $("#crack-overlay");
    if (pct >= 80) {
      crackEl.setAttribute("class", "crack-overlay stage-2");
    } else if (pct >= 60) {
      crackEl.setAttribute("class", "crack-overlay stage-1");
    }

    animatePiggyShake(state.shakes);
    spawnPiggySparks();
    CuteAudio.tap(state.shakes);

    if (state.shakes >= max) {
      setTimeout(() => {
        CuteAudio.celebrate();
        revealPiggyGift();
      }, 340);
    }
  }

  function initPiggyPage() {
    const cfg = CONFIG.piggyPage;
    $("#piggy-pill-tag").textContent = cfg.pillTag;
    $("#piggy-title").innerHTML = cfg.title.replace(/\n/g, "<br />");
    $("#piggy-subtitle").textContent = cfg.subtitle;
    $("#piggy-hint").textContent = cfg.idleHint;
    $("#shake-btn-text").textContent = cfg.shakeButtonText;
    $("#reroll-btn-text").textContent = cfg.rerollButtonText;
    $("#to-page-2-text").textContent = cfg.nextPageButtonText;
    $("#shake-counter").textContent = `0 / ${cfg.maxShakes}`;
    setSafeImage($("#piggy-img"), cfg.piggyImage, cfg.piggyAlt);

    $("#piggy-tap-area").addEventListener("click", handlePiggyTap);
    $("#shake-btn").addEventListener("click", handlePiggyTap);
    $("#reroll-piggy-btn").addEventListener("click", resetPiggyStage);
    $("#to-page-2-btn").addEventListener("click", () => navigateToPage(2));

    $("#next-wish-btn").addEventListener("click", () => {
      const wishes = cfg.newYearWishes;
      state.wishIndex = (state.wishIndex + 1) % wishes.length;
      const wishEl = $("#wish-text");
      if (window.gsap) {
        window.gsap.fromTo(
          wishEl,
          { opacity: 0, y: 6 },
          { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }
        );
      }
      wishEl.textContent = wishes[state.wishIndex];
    });
  }

  // ==========================================================================
  // 5. PAGE 2: 2x2 3D-FLIP LUCKY ENVELOPES + DECK MODE SWITCHER
  // ==========================================================================
  function renderLixiGrid(animateIn = true) {
    const mode = CONFIG.lixiPage.modes[state.lixiModeIndex];
    if (!state.lixiOrders[mode.id]) {
      state.lixiOrders[mode.id] = mode.envelopes.slice();
    }
    const envelopes = state.lixiOrders[mode.id];

    const switchEl = $("#lixi-mode-switch");
    const thumb = $("#lixi-switch-thumb");
    const banner = $("#lixi-status-banner");
    const grid = $("#envelope-grid");

    // Update switch skin & sliding thumb
    switchEl.className = `segmented-switch ${mode.switchThemeClass || ""}`.trim();
    thumb.style.transform = `translateX(${state.lixiModeIndex * 100}%)`;
    $$("#lixi-mode-switch .segment-btn").forEach((btn, idx) => {
      btn.classList.toggle("active", idx === state.lixiModeIndex);
      btn.setAttribute("aria-selected", String(idx === state.lixiModeIndex));
    });

    // Update status banner & envelope skin class
    banner.className = `mode-status-banner ${mode.themeClass}`;
    $("#lixi-status-text").textContent = mode.statusText;
    grid.className = `envelope-grid ${mode.themeClass}`;
    grid.innerHTML = "";

    envelopes.forEach((env, idx) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "envelope-card";
      card.setAttribute("aria-label", `Mở phong bao lì xì số ${idx + 1}`);
      card.innerHTML = `
        <div class="envelope-inner">
          <div class="envelope-face envelope-front">
            <span class="env-year">${CONFIG.meta.year}</span>
            <span class="env-seal">
              <svg class="ico ico-md"><use href="#${mode.sealIcon || "ico-lixi"}" /></svg>
            </span>
            <span class="env-cta">Chạm để mở</span>
          </div>
          <div class="envelope-face envelope-back">
            <span class="env-back-badge">${env.badge}</span>
            <strong class="env-back-title">${env.title}</strong>
            <p class="env-back-detail">${env.detail}</p>
            <span class="env-back-picked">
              <svg class="ico ico-xs"><use href="#ico-check-sticker" /></svg>
              Đã ghim vào vé
            </span>
          </div>
        </div>
      `;

      card.addEventListener("click", () => {
        const willFlip = !card.classList.contains("flipped");
        card.classList.toggle("flipped", willFlip);
        CuteAudio.flip();
        if (willFlip) {
          state.pickedLixi = env;
          syncTicketLoot();
          const rect = card.getBoundingClientRect();
          fireConfetti({
            particleCount: 38,
            spread: 58,
            origin: {
              x: (rect.left + rect.width / 2) / window.innerWidth,
              y: (rect.top + rect.height / 2) / window.innerHeight,
            },
          });
          showToast(`Trúng lộc: ${env.title}!`);
        }
      });

      grid.appendChild(card);
    });

    if (animateIn && window.gsap) {
      window.gsap.fromTo(
        "#envelope-grid .envelope-card",
        { opacity: 0, y: 16, scale: 0.92 },
        { opacity: 1, y: 0, scale: 1, duration: 0.36, stagger: 0.06, ease: "back.out(1.4)" }
      );
    }
  }

  function shuffleLixiEnvelopes() {
    const mode = CONFIG.lixiPage.modes[state.lixiModeIndex];
    const cards = $$("#envelope-grid .envelope-card");
    cards.forEach((c) => c.classList.remove("flipped"));

    state.lixiOrders[mode.id] = shuffleArray(mode.envelopes);

    if (window.gsap && cards.length) {
      window.gsap.to(cards, {
        scale: 0.84,
        rotation: (i) => (i % 2 === 0 ? -8 : 8),
        y: (i) => (i < 2 ? 14 : -14),
        x: (i) => (i % 2 === 0 ? 14 : -14),
        duration: 0.22,
        ease: "power2.in",
        onComplete: () => {
          renderLixiGrid(true);
          showToast("Đã xào lại 4 phong bao mới toanh!");
        },
      });
    } else {
      renderLixiGrid(true);
      showToast("Đã xào lại 4 phong bao mới toanh!");
    }
  }

  function initLixiPage() {
    const cfg = CONFIG.lixiPage;
    $("#lixi-title").textContent = cfg.title;
    $("#lixi-subtitle").textContent = cfg.subtitle;
    $("#shuffle-lixi-text").textContent = cfg.shuffleButtonText;
    $("#to-page-3-text").textContent = cfg.nextPageButtonText;

    const switchEl = $("#lixi-mode-switch");
    cfg.modes.forEach((mode, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.role = "tab";
      btn.className = `segment-btn ${idx === 0 ? "active" : ""}`;
      btn.textContent = mode.label;
      btn.addEventListener("click", () => {
        if (state.lixiModeIndex === idx) return;
        state.lixiModeIndex = idx;
        renderLixiGrid(true);
      });
      switchEl.appendChild(btn);
    });

    $("#shuffle-lixi-btn").addEventListener("click", shuffleLixiEnvelopes);
    $("#to-page-3-btn").addEventListener("click", () => navigateToPage(3));

    renderLixiGrid(false);
  }

  // ==========================================================================
  // 6. PAGE 3: SWIPEABLE STACKED POLAROID DECK + 3-WAY MOOD SWITCHER
  // ==========================================================================
  function getActiveMood() {
    return CONFIG.menuPage.moods[state.moodIndex];
  }

  function getActivePolaroidItem() {
    const mood = getActiveMood();
    const idx = state.moodCardIndexes[mood.id] || 0;
    return { mood, idx, item: mood.items[idx] };
  }

  function renderPolaroidCard(animateDirection = "none") {
    const { mood, idx, item } = getActivePolaroidItem();
    const switchEl = $("#mood-switch");
    const thumb = $("#mood-switch-thumb");
    const stage = $("#polaroid-stage");
    const card = $("#polaroid-active-card");

    // Update 3-way switcher thumb & colors
    switchEl.className = `segmented-switch three-way ${mood.switchThemeClass || ""}`.trim();
    thumb.style.transform = `translateX(${state.moodIndex * 100}%)`;
    $$("#mood-switch .segment-btn").forEach((btn, i) => {
      btn.classList.toggle("active", i === state.moodIndex);
      btn.setAttribute("aria-selected", String(i === state.moodIndex));
    });

    // Update Polaroid mood visual theme & washi tape
    stage.className = `polaroid-stage ${mood.themeClass}`;
    $("#polaroid-tape").textContent = mood.tapeText;

    if (!item) return;

    setSafeImage($("#polaroid-img"), item.image, item.title);
    $("#polaroid-counter").textContent = `${idx + 1} / ${mood.items.length} • ${mood.label}`;
    $("#polaroid-title").textContent = item.title;
    $("#polaroid-desc").textContent = item.desc;

    const isPicked = state.pickedMenuItems.has(item.id);
    $("#polaroid-picked-ribbon").classList.toggle("hidden", !isPicked);
    $("#pick-card-text").textContent = isPicked
      ? CONFIG.menuPage.pickedButtonText
      : CONFIG.menuPage.pickButtonText;

    // Reset any drag offset
    card.style.transform = "";
    $("#drag-stamp-like").style.opacity = "0";
    $("#drag-stamp-skip").style.opacity = "0";

    if (animateDirection !== "none" && window.gsap) {
      const fromX = animateDirection === "next" ? 36 : animateDirection === "mood" ? 0 : -36;
      const fromRot = animateDirection === "next" ? 4 : animateDirection === "mood" ? -2.5 : -4;
      window.gsap.fromTo(
        card,
        { opacity: 0.25, x: fromX, y: 12, rotation: fromRot, scale: 0.94 },
        { opacity: 1, x: 0, y: 0, rotation: 0, scale: 1, duration: 0.36, ease: "back.out(1.4)" }
      );
    }
  }

  function advancePolaroid(direction = "left") {
    const mood = getActiveMood();
    const cur = state.moodCardIndexes[mood.id] || 0;
    const next = (cur + 1) % mood.items.length;
    state.moodCardIndexes[mood.id] = next;

    const card = $("#polaroid-active-card");
    if (window.gsap) {
      const flyX = direction === "right" ? 210 : -210;
      const flyRot = direction === "right" ? 14 : -14;
      window.gsap.to(card, {
        x: flyX,
        rotation: flyRot,
        opacity: 0,
        duration: 0.24,
        ease: "power2.in",
        onComplete: () => renderPolaroidCard("next"),
      });
    } else {
      renderPolaroidCard("next");
    }
  }

  function pickCurrentPolaroid(fromSwipe = false) {
    const { item } = getActivePolaroidItem();
    if (!item) return;

    const alreadyPicked = state.pickedMenuItems.has(item.id);
    if (!alreadyPicked) {
      state.pickedMenuItems.set(item.id, { id: item.id, title: item.title, tag: item.tag });
      fireConfetti({ particleCount: 34, spread: 54, origin: { y: 0.62 } });
      showToast(`Đã chốt: ${item.title}!`);
    } else if (!fromSwipe) {
      // Clicking again lets user still see confirmation or advance smoothly
      showToast(`Kèo "${item.title}" đã nằm trong danh sách rồi nè!`);
    }

    updateTopBar();
    renderPickedTray();
    syncTicketLoot();

    // Update badge immediately, then glide to next card if there are multiple items
    $("#polaroid-picked-ribbon").classList.remove("hidden");
    $("#pick-card-text").textContent = CONFIG.menuPage.pickedButtonText;

    const mood = getActiveMood();
    if (mood.items.length > 1) {
      setTimeout(() => advancePolaroid("right"), fromSwipe ? 40 : 280);
    }
  }

  function renderPickedTray() {
    const list = $("#picked-tray-list");
    if (!list) return;
    list.innerHTML = "";
    if (state.pickedMenuItems.size === 0) {
      const li = document.createElement("li");
      li.className = "picked-tray-item";
      li.innerHTML = `<span>Chưa chốt kèo nào — quẹt chọn thử 1 món nha!</span>`;
      list.appendChild(li);
      return;
    }

    state.pickedMenuItems.forEach((entry) => {
      const li = document.createElement("li");
      li.className = "picked-tray-item";
      li.innerHTML = `
        <span>${entry.title}</span>
        <button type="button" class="remove-item-btn">Bỏ chọn</button>
      `;
      li.querySelector(".remove-item-btn").addEventListener("click", () => {
        state.pickedMenuItems.delete(entry.id);
        updateTopBar();
        renderPickedTray();
        renderPolaroidCard("none");
        syncTicketLoot();
      });
      list.appendChild(li);
    });
  }

  function togglePickedTray() {
    const tray = $("#picked-tray");
    if (!tray) return;
    renderPickedTray();
    tray.classList.toggle("hidden");
  }

  function initPolaroidSwipeGesture() {
    const card = $("#polaroid-active-card");
    const likeStamp = $("#drag-stamp-like");
    const skipStamp = $("#drag-stamp-skip");

    let dragging = false;
    let startX = 0;
    let deltaX = 0;

    function onDown(e) {
      // Ignore drags starting on buttons inside card
      if (e.target.closest("button")) return;
      dragging = true;
      startX = e.clientX;
      deltaX = 0;
      card.style.transition = "none";
      if (card.setPointerCapture) {
        try {
          card.setPointerCapture(e.pointerId);
        } catch (_) {}
      }
    }

    function onMove(e) {
      if (!dragging) return;
      deltaX = e.clientX - startX;
      const rot = deltaX * 0.06;
      card.style.transform = `translateX(${deltaX}px) rotate(${rot}deg)`;

      const likeOpacity = Math.min(1, Math.max(0, (deltaX - 24) / 70));
      const skipOpacity = Math.min(1, Math.max(0, (-deltaX - 24) / 70));
      likeStamp.style.opacity = String(likeOpacity);
      skipStamp.style.opacity = String(skipOpacity);
    }

    function onUp() {
      if (!dragging) return;
      dragging = false;
      card.style.transition = "";

      if (deltaX > 78) {
        pickCurrentPolaroid(true);
      } else if (deltaX < -78) {
        advancePolaroid("left");
      } else {
        likeStamp.style.opacity = "0";
        skipStamp.style.opacity = "0";
        if (window.gsap) {
          window.gsap.to(card, { x: 0, rotation: 0, duration: 0.32, ease: "elastic.out(1, 0.55)" });
        } else {
          card.style.transform = "";
        }
      }
    }

    card.addEventListener("pointerdown", onDown);
    card.addEventListener("pointermove", onMove);
    card.addEventListener("pointerup", onUp);
    card.addEventListener("pointercancel", onUp);
  }

  function initMenuPage() {
    const cfg = CONFIG.menuPage;
    $("#menu-title").textContent = cfg.title;
    $("#menu-subtitle").textContent = cfg.subtitle;
    $("#skip-card-text").textContent = cfg.skipButtonText;
    $("#pick-card-text").textContent = cfg.pickButtonText;
    $("#to-page-4-text").textContent = cfg.nextPageButtonText;

    const switchEl = $("#mood-switch");
    cfg.moods.forEach((mood, idx) => {
      state.moodCardIndexes[mood.id] = 0;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.role = "tab";
      btn.className = `segment-btn ${idx === 0 ? "active" : ""}`;
      btn.textContent = mood.label;
      btn.addEventListener("click", () => {
        if (state.moodIndex === idx) return;
        state.moodIndex = idx;
        renderPolaroidCard("mood");
      });
      switchEl.appendChild(btn);
    });

    $("#skip-card-btn").addEventListener("click", () => advancePolaroid("left"));
    $("#pick-card-btn").addEventListener("click", () => pickCurrentPolaroid(false));
    $("#to-page-4-btn").addEventListener("click", () => navigateToPage(4));
    $("#close-tray-btn").addEventListener("click", () => $("#picked-tray").classList.add("hidden"));

    initPolaroidSwipeGesture();
    renderPolaroidCard("none");
  }

  // ==========================================================================
  // 6B. CUSTOM AVATAR ICON CHARM & PAGE 4: GÓC ẢNH XINH (7 CUTE PHOTOS)
  // ==========================================================================
  function spawnFloatingHearts(originEl, count = 6) {
    if (!originEl) return;
    const rect = originEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const symbols = ["♡", "♥", "✦", "✿"];
    const colors = ["#ff4785", "#ff7aa2", "#ff9e7d", "#f5b82e"];

    for (let i = 0; i < count; i++) {
      const span = document.createElement("span");
      span.className = "floating-heart-burst";
      span.textContent = symbols[i % symbols.length];
      span.style.left = `${cx + (Math.random() - 0.5) * 20}px`;
      span.style.top = `${cy + (Math.random() - 0.5) * 10}px`;
      span.style.color = colors[i % colors.length];
      span.style.setProperty("--hx", `${(Math.random() - 0.5) * 76}px`);
      span.style.setProperty("--hr", `${(Math.random() - 0.5) * 34}deg`);
      document.body.appendChild(span);
      setTimeout(() => span.remove(), 980);
    }
  }

  function initCustomAvatarCharm() {
    const greetings = CONFIG.meta.avatarGreetings || ["Xinh xỉu luôn nè!"];

    const triggerCharm = (el, jumpToAlbum = false) => {
      CuteAudio.flip();
      spawnFloatingHearts(el, 7);
      const msg = greetings[state.avatarGreetIndex % greetings.length];
      state.avatarGreetIndex += 1;
      showToast(msg);
      if (jumpToAlbum && state.currentPage !== 4) {
        setTimeout(() => navigateToPage(4), 220);
      }
    };

    const topAvatar = $("#custom-avatar-btn");
    if (topAvatar) {
      topAvatar.addEventListener("click", () => {
        if (state.currentPage === 4) {
          triggerCharm(topAvatar, false);
          fireConfetti({ particleCount: 32, spread: 58, origin: { x: 0.2, y: 0.14 } });
        } else {
          triggerCharm(topAvatar, true);
        }
      });
    }

    const heroRibbon = $("#hero-avatar-ribbon");
    if (heroRibbon) {
      heroRibbon.addEventListener("click", () => triggerCharm(heroRibbon, true));
    }

    const mascot = $("#gallery-mascot-icon");
    if (mascot) {
      mascot.addEventListener("click", () => {
        triggerCharm(mascot, false);
        fireConfetti({ particleCount: 40, spread: 64, origin: { y: 0.26 } });
      });
    }
  }

  function getGalleryPhotos() {
    return (CONFIG.galleryPage && CONFIG.galleryPage.photos) || [];
  }

  function getLikeEntry(photo) {
    if (!state.photoLikes[photo.id]) {
      state.photoLikes[photo.id] = { count: photo.likes || 50, liked: false };
    }
    return state.photoLikes[photo.id];
  }

  function togglePhotoLike(photo, triggerEl) {
    const entry = getLikeEntry(photo);
    entry.liked = !entry.liked;
    entry.count += entry.liked ? 1 : -1;

    CuteAudio.tap(entry.liked ? 3 : 1);
    if (entry.liked) {
      spawnFloatingHearts(triggerEl, 7);
      showToast(`Đã thả tim "${photo.title}" ♡`);
    }
    syncAllLikeDisplays();
  }

  function syncAllLikeDisplays() {
    const photos = getGalleryPhotos();
    photos.forEach((photo) => {
      const entry = getLikeEntry(photo);
      const btn = document.querySelector(`.scrap-heart-btn[data-photo-id="${photo.id}"]`);
      if (btn) {
        btn.classList.toggle("liked", entry.liked);
        const span = btn.querySelector("span");
        if (span) span.textContent = String(entry.count);
      }
    });

    const spotPhoto = photos[state.spotlightIndex];
    if (spotPhoto) {
      const entry = getLikeEntry(spotPhoto);
      const sBtn = $("#spotlight-heart-btn");
      if (sBtn) sBtn.classList.toggle("liked", entry.liked);
      const sCount = $("#spotlight-likes");
      if (sCount) sCount.textContent = String(entry.count);
    }

    if (state.lightboxIndex >= 0 && photos[state.lightboxIndex]) {
      const entry = getLikeEntry(photos[state.lightboxIndex]);
      const lBtn = $("#lightbox-like-btn");
      if (lBtn) lBtn.classList.toggle("liked", entry.liked);
      const lCount = $("#lightbox-like-count");
      if (lCount) lCount.textContent = String(entry.count);
    }
  }

  function renderScrapbookGrid() {
    const grid = $("#scrapbook-grid");
    if (!grid) return;
    const photos = getGalleryPhotos();
    grid.innerHTML = "";

    photos.forEach((photo, idx) => {
      const entry = getLikeEntry(photo);
      const card = document.createElement("article");
      card.className = `scrapbook-card ${photo.featured ? "is-featured" : ""}`.trim();
      card.style.setProperty("--tilt", `${photo.tilt || 0}deg`);
      card.innerHTML = `
        <span class="scrap-tape ${photo.tapeStyle || "tape-pink"}">${photo.dateLabel || `0${idx + 1}`}</span>
        <div class="scrap-photo-box">
          <img src="" alt="" loading="lazy" />
          <span class="scrap-tag-chip">${photo.tag}</span>
          <button type="button" class="scrap-heart-btn ${entry.liked ? "liked" : ""}" data-photo-id="${photo.id}" aria-label="Thả tim ảnh ${photo.title}">
            <svg class="ico ico-xs"><use href="#ico-heart" /></svg>
            <span>${entry.count}</span>
          </button>
        </div>
        <div class="scrap-caption-row">
          <h3 class="scrap-title">${photo.title}</h3>
          <p class="scrap-desc">${photo.caption}</p>
        </div>
      `;

      setSafeImage(card.querySelector("img"), photo.image, photo.title);

      const heartBtn = card.querySelector(".scrap-heart-btn");
      heartBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        togglePhotoLike(photo, heartBtn);
      });

      card.addEventListener("click", () => openLightbox(idx));
      grid.appendChild(card);
    });
  }

  function renderSpotlight(animate = false) {
    const photos = getGalleryPhotos();
    if (!photos.length) return;
    const idx = ((state.spotlightIndex % photos.length) + photos.length) % photos.length;
    state.spotlightIndex = idx;
    const photo = photos[idx];
    const entry = getLikeEntry(photo);

    $("#spotlight-tag").textContent = photo.tag;
    $("#spotlight-index").textContent = `${String(idx + 1).padStart(2, "0")} / ${String(photos.length).padStart(2, "0")}`;
    $("#spotlight-title").textContent = photo.title;
    $("#spotlight-desc").textContent = photo.caption;
    $("#spotlight-likes").textContent = String(entry.count);
    $("#spotlight-heart-btn").classList.toggle("liked", entry.liked);

    const imgEl = $("#spotlight-img");
    setSafeImage(imgEl, photo.image, photo.title);
    if (animate && window.gsap) {
      window.gsap.fromTo(
        imgEl,
        { opacity: 0.35, scale: 1.05 },
        { opacity: 1, scale: 1, duration: 0.36, ease: "power2.out" }
      );
    }

    $$("#filmstrip-rail .filmstrip-thumb").forEach((btn, i) => {
      btn.classList.toggle("active", i === idx);
    });
  }

  function stopSpotlightAutoplay() {
    if (state.spotlightTimer) {
      clearInterval(state.spotlightTimer);
      state.spotlightTimer = null;
    }
    const ico = $("#spotlight-autoplay-ico use");
    const txt = $("#spotlight-autoplay-text");
    if (ico) ico.setAttribute("href", "#ico-play");
    if (txt) txt.textContent = "Tự chạy ảnh";
  }

  function toggleSpotlightAutoplay() {
    if (state.spotlightTimer) {
      stopSpotlightAutoplay();
      return;
    }
    const ico = $("#spotlight-autoplay-ico use");
    const txt = $("#spotlight-autoplay-text");
    if (ico) ico.setAttribute("href", "#ico-pause");
    if (txt) txt.textContent = "Tạm dừng";
    state.spotlightTimer = setInterval(() => {
      state.spotlightIndex += 1;
      renderSpotlight(true);
    }, 2600);
    showToast("Đang chiếu slideshow ảnh xinh nè!");
  }

  function renderPhotobooth() {
    const cfg = CONFIG.galleryPage;
    if (!cfg) return;
    const photos = getGalleryPhotos();
    const theme = cfg.photoboothThemes[state.boothThemeIndex] || cfg.photoboothThemes[0];

    const strip = $("#photobooth-strip");
    strip.className = `photobooth-strip theme-${theme.id}`;
    $("#photobooth-stamp").textContent = theme.stamp;

    $$("#photobooth-theme-bar .booth-theme-chip").forEach((btn, idx) => {
      btn.classList.toggle("active", idx === state.boothThemeIndex);
    });

    const slotsEl = $("#photobooth-slots");
    slotsEl.innerHTML = "";
    state.boothSlots.forEach((photoIdx, slotIdx) => {
      const photo = photos[photoIdx % photos.length];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "strip-slot-btn";
      btn.setAttribute("aria-label", `Đổi ảnh ô số ${slotIdx + 1}`);
      btn.innerHTML = `
        <img src="" alt="" />
        <span class="strip-slot-badge">Đổi ảnh</span>
      `;
      setSafeImage(btn.querySelector("img"), photo.image, photo.title);
      btn.addEventListener("click", () => {
        state.boothSlots[slotIdx] = (state.boothSlots[slotIdx] + 1) % photos.length;
        CuteAudio.flip();
        renderPhotobooth();
      });
      slotsEl.appendChild(btn);
    });
  }

  function downloadPhotoboothStrip() {
    const cfg = CONFIG.galleryPage;
    const photos = getGalleryPhotos();
    const theme = cfg.photoboothThemes[state.boothThemeIndex] || cfg.photoboothThemes[0];

    const loadImg = (src) =>
      new Promise((resolve, reject) => {
        const im = new Image();
        im.onload = () => resolve(im);
        im.onerror = reject;
        im.src = src;
      });

    const slotSrcs = state.boothSlots.map((idx) => photos[idx % photos.length].image);
    Promise.all([...slotSrcs.map(loadImg), loadImg(CONFIG.meta.customIconImage || "assets/custom-icon.png")])
      .then((loaded) => {
        const slotImgs = loaded.slice(0, 4);
        const iconImg = loaded[4];

        const W = 640;
        const pad = 34;
        const slotW = W - pad * 2;
        const slotH = 448;
        const gap = 22;
        const headerH = 74;
        const footerH = 98;
        const H = headerH + slotH * 4 + gap * 3 + footerH;

        const canvas = document.createElement("canvas");
        canvas.width = W;
        canvas.height = H;
        const ctx = canvas.getContext("2d");

        // Theme background
        ctx.fillStyle = theme.bg;
        ctx.fillRect(0, 0, W, H);

        if (theme.pattern === "gingham") {
          ctx.fillStyle = "rgba(114, 168, 232, 0.16)";
          for (let x = 0; x < W; x += 36) ctx.fillRect(x, 0, 18, H);
          for (let y = 0; y < H; y += 36) ctx.fillRect(0, y, W, 18);
        } else {
          ctx.fillStyle = "rgba(255, 255, 255, 0.55)";
          for (let x = 18; x < W; x += 32) {
            for (let y = 18; y < H; y += 32) {
              ctx.beginPath();
              ctx.arc(x, y, 3, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }

        // Outer border
        ctx.strokeStyle = theme.border;
        ctx.lineWidth = 10;
        ctx.strokeRect(5, 5, W - 10, H - 10);

        // Header text
        ctx.fillStyle = theme.ink;
        ctx.font = '700 22px "JetBrains Mono", monospace';
        ctx.textAlign = "center";
        ctx.fillText("✿   PHOTO BOOTH • 2027   ✿", W / 2, 46);

        // 4 photo slots (cover crop biased slightly upper for faces)
        slotImgs.forEach((im, i) => {
          const y = headerH + i * (slotH + gap);
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(pad - 6, y - 6, slotW + 12, slotH + 12);

          const targetRatio = slotW / slotH;
          const imgRatio = im.width / im.height;
          let sx = 0, sy = 0, sw = im.width, sh = im.height;
          if (imgRatio > targetRatio) {
            sw = im.height * targetRatio;
            sx = (im.width - sw) / 2;
          } else {
            sh = im.width / targetRatio;
            sy = (im.height - sh) * 0.22;
          }
          ctx.drawImage(im, sx, sy, sw, sh, pad, y, slotW, slotH);
        });

        // Footer with custom portrait icon + stamp
        const footY = H - footerH / 2;
        const iconSize = 46;
        ctx.drawImage(iconImg, W / 2 - 196, footY - iconSize / 2, iconSize, iconSize);
        ctx.fillStyle = theme.ink;
        ctx.font = '700 21px "JetBrains Mono", monospace';
        ctx.textAlign = "left";
        ctx.fillText(theme.stamp, W / 2 - 138, footY + 7);

        try {
          const url = canvas.toDataURL("image/png");
          const link = document.createElement("a");
          link.download = `photobooth-2027-${theme.id}.png`;
          link.href = url;
          document.body.appendChild(link);
          link.click();
          link.remove();
          CuteAudio.celebrate();
          fireConfetti({ particleCount: 45, spread: 64, origin: { y: 0.65 } });
          showToast("Đã lưu dải ảnh Photobooth 4 ô siêu xinh!");
        } catch (_) {
          showToast("Mở qua link web (HTTP/GitHub Pages) để tải ảnh PNG nha!");
        }
      })
      .catch(() => {
        showToast("Không thể xuất ảnh ngay lúc này, cậu chụp màn hình dải ảnh nhé!");
      });
  }

  function openLightbox(idx) {
    const photos = getGalleryPhotos();
    if (!photos.length) return;
    state.lightboxIndex = ((idx % photos.length) + photos.length) % photos.length;
    const photo = photos[state.lightboxIndex];
    const entry = getLikeEntry(photo);

    $("#lightbox-tape").textContent = photo.dateLabel || `0${state.lightboxIndex + 1}`;
    setSafeImage($("#lightbox-img"), photo.image, photo.title);
    $("#lightbox-title").textContent = photo.title;
    $("#lightbox-caption").textContent = photo.caption;
    $("#lightbox-like-count").textContent = String(entry.count);
    $("#lightbox-like-btn").classList.toggle("liked", entry.liked);
    $("#lightbox-counter").textContent = `${state.lightboxIndex + 1} / ${photos.length}`;

    $("#photo-lightbox").classList.remove("hidden");
    CuteAudio.flip();
  }

  function closeLightbox() {
    state.lightboxIndex = -1;
    $("#photo-lightbox").classList.add("hidden");
  }

  function switchGalleryMode(modeId, modeIdx) {
    state.galleryMode = modeId;
    if (modeId !== "spotlight") stopSpotlightAutoplay();

    const switchEl = $("#gallery-mode-switch");
    const thumb = $("#gallery-switch-thumb");
    const themeMap = { scrapbook: "", spotlight: "theme-sky", photobooth: "theme-booth" };
    switchEl.className = `segmented-switch three-way gallery-mode-switch ${themeMap[modeId] || ""}`.trim();
    thumb.style.transform = `translateX(${modeIdx * 100}%)`;

    $$("#gallery-mode-switch .segment-btn").forEach((btn, idx) => {
      btn.classList.toggle("active", idx === modeIdx);
      btn.setAttribute("aria-selected", String(idx === modeIdx));
    });

    $("#gallery-view-scrapbook").classList.toggle("hidden", modeId !== "scrapbook");
    $("#gallery-view-spotlight").classList.toggle("hidden", modeId !== "spotlight");
    $("#gallery-view-photobooth").classList.toggle("hidden", modeId !== "photobooth");
  }

  function initGalleryPage() {
    const cfg = CONFIG.galleryPage;
    if (!cfg) return;

    $("#gallery-title").textContent = cfg.title;
    $("#gallery-subtitle").textContent = cfg.subtitle;
    $("#to-page-5-text").textContent = cfg.nextPageButtonText;

    // Initialize like states
    cfg.photos.forEach((p) => {
      state.photoLikes[p.id] = { count: p.likes || 50, liked: false };
    });

    // Mode switcher tabs
    $$("#gallery-mode-switch .segment-btn").forEach((btn, idx) => {
      btn.addEventListener("click", () => {
        const mode = btn.dataset.galleryMode;
        if (state.galleryMode === mode) return;
        CuteAudio.flip();
        switchGalleryMode(mode, idx);
      });
    });

    // Render View 1: Scrapbook Collage
    renderScrapbookGrid();

    // Render View 2: Spotlight + 7-thumbnail Filmstrip
    const rail = $("#filmstrip-rail");
    rail.innerHTML = "";
    cfg.photos.forEach((photo, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `filmstrip-thumb ${idx === 0 ? "active" : ""}`;
      btn.setAttribute("aria-label", `Xem ảnh ${photo.title}`);
      btn.innerHTML = `<img src="" alt="" />`;
      setSafeImage(btn.querySelector("img"), photo.image, photo.title);
      btn.addEventListener("click", () => {
        state.spotlightIndex = idx;
        renderSpotlight(true);
      });
      rail.appendChild(btn);
    });

    $("#spotlight-prev-btn").addEventListener("click", () => {
      state.spotlightIndex -= 1;
      renderSpotlight(true);
    });
    $("#spotlight-next-btn").addEventListener("click", () => {
      state.spotlightIndex += 1;
      renderSpotlight(true);
    });
    $("#spotlight-autoplay-btn").addEventListener("click", toggleSpotlightAutoplay);
    $("#spotlight-frame").addEventListener("click", (e) => {
      if (e.target.closest("button")) return;
      openLightbox(state.spotlightIndex);
    });
    $("#spotlight-heart-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      const photo = cfg.photos[state.spotlightIndex];
      if (photo) togglePhotoLike(photo, $("#spotlight-heart-btn"));
    });
    renderSpotlight(false);

    // Render View 3: Korean 4-Cut Photobooth Studio
    const themeBar = $("#photobooth-theme-bar");
    themeBar.innerHTML = "";
    cfg.photoboothThemes.forEach((theme, idx) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = `booth-theme-chip ${idx === 0 ? "active" : ""}`;
      chip.innerHTML = `<span class="booth-swatch" style="background:${theme.bg};border-color:${theme.border}"></span><span>${theme.label}</span>`;
      chip.addEventListener("click", () => {
        state.boothThemeIndex = idx;
        CuteAudio.flip();
        renderPhotobooth();
      });
      themeBar.appendChild(chip);
    });

    $("#photobooth-shuffle-btn").addEventListener("click", () => {
      const allIdxs = cfg.photos.map((_, i) => i);
      state.boothSlots = shuffleArray(allIdxs).slice(0, 4);
      CuteAudio.flip();
      renderPhotobooth();
      showToast("Đã đổi combo 4 ảnh Photobooth mới toanh!");
    });
    $("#photobooth-download-btn").addEventListener("click", downloadPhotoboothStrip);
    renderPhotobooth();

    // Lightbox events
    $("#lightbox-close-btn").addEventListener("click", closeLightbox);
    $("#lightbox-backdrop").addEventListener("click", closeLightbox);
    $("#lightbox-prev-btn").addEventListener("click", () => openLightbox(state.lightboxIndex - 1));
    $("#lightbox-next-btn").addEventListener("click", () => openLightbox(state.lightboxIndex + 1));
    $("#lightbox-like-btn").addEventListener("click", () => {
      const photo = cfg.photos[state.lightboxIndex];
      if (photo) togglePhotoLike(photo, $("#lightbox-like-btn"));
    });
    document.addEventListener("keydown", (e) => {
      if (state.lightboxIndex < 0) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") openLightbox(state.lightboxIndex - 1);
      if (e.key === "ArrowRight") openLightbox(state.lightboxIndex + 1);
    });

    $("#to-page-5-btn").addEventListener("click", () => navigateToPage(5));
  }

  // ==========================================================================
  // 7. PAGE 5: PERFORATED VIP BOARDING PASS TICKET
  // ==========================================================================
  function syncTicketLoot() {
    const container = $("#ticket-loot-tags");
    if (!container) return;
    container.innerHTML = "";

    const items = [];
    if (state.wonGift) {
      items.push({ label: `Quà heo: ${state.wonGift.name}`, icon: "ico-gift" });
    }
    if (state.pickedLixi) {
      items.push({ label: `Lì xì: ${state.pickedLixi.title}`, icon: "ico-lixi" });
    }
    state.pickedMenuItems.forEach((entry) => {
      items.push({ label: entry.title, icon: "ico-boba" });
    });

    if (items.length === 0) {
      const pill = document.createElement("span");
      pill.className = "loot-pill loot-empty";
      pill.textContent = "Chưa gom món nào — quay lại đập heo hoặc chọn đồ ăn nha!";
      container.appendChild(pill);
      return;
    }

    items.forEach((it) => {
      const pill = document.createElement("span");
      pill.className = "loot-pill";
      pill.innerHTML = `<svg class="ico ico-xs"><use href="#${it.icon}" /></svg><span>${it.label}</span>`;
      container.appendChild(pill);
    });
  }

  function renderTicketView(animateSwap = false) {
    const slot = CONFIG.ticketPage.timeSlots[state.timeSlotIndex];
    const dress = CONFIG.ticketPage.dressCodes[state.dressIndex];

    const switchEl = $("#time-switch");
    const thumb = $("#time-switch-thumb");
    const ticketCard = $("#ticket-card");

    switchEl.className = `segmented-switch ${slot.switchThemeClass || ""}`.trim();
    thumb.style.transform = `translateX(${state.timeSlotIndex * 100}%)`;
    $$("#time-switch .segment-btn").forEach((btn, idx) => {
      btn.classList.toggle("active", idx === state.timeSlotIndex);
      btn.setAttribute("aria-selected", String(idx === state.timeSlotIndex));
    });

    ticketCard.className = `ticket-card ${slot.themeClass}`;
    $("#ticket-code").textContent = slot.code;
    $("#ticket-time-pill").textContent = slot.timeLabel;
    $("#ticket-vibe-chip").textContent = slot.vibeTag;
    $("#ticket-companions").textContent = CONFIG.meta.companionsLabel;
    $("#ticket-dress-display").textContent = dress.label;

    const bannerImg = $("#ticket-banner-img");
    if (animateSwap && window.gsap) {
      window.gsap.fromTo(bannerImg, { opacity: 0.3, scale: 1.06 }, { opacity: 1, scale: 1, duration: 0.42 });
    }
    setSafeImage(bannerImg, slot.bannerImage, slot.bannerAlt);

    // Update secret itinerary stops
    const list = $("#itinerary-list");
    list.innerHTML = "";
    slot.itinerary.forEach((step) => {
      const li = document.createElement("li");
      li.className = "itinerary-item";
      li.innerHTML = `<span class="itinerary-time">${step.time}</span><span>${step.text}</span>`;
      list.appendChild(li);
    });

    syncTicketLoot();
  }

  function buildCopySummaryMessage() {
    const slot = CONFIG.ticketPage.timeSlots[state.timeSlotIndex];
    const dress = CONFIG.ticketPage.dressCodes[state.dressIndex];
    const giftText = state.wonGift ? state.wonGift.name : "Tùy chọn tại chỗ";
    const lixiText = state.pickedLixi ? state.pickedLixi.title : "Chưa bốc lì xì";
    const menuList =
      state.pickedMenuItems.size > 0
        ? Array.from(state.pickedMenuItems.values())
            .map((m) => m.title)
            .join(", ")
        : "Tới nơi tính tiếp";

    return [
      `CHỐT KÈO ĐÓN TẾT ${CONFIG.meta.year} (${slot.code})!`,
      `- Khung giờ: ${slot.label} (${slot.timeLabel})`,
      `- Trang phục: ${dress.label}`,
      `- Quà đập heo đất: ${giftText}`,
      `- Lộc lì xì bốc được: ${lixiText}`,
      `- Kèo ăn chơi đã chọn: ${menuList}`,
      `Hẹn gặp đúng giờ nha cạ cứng!`,
    ].join("\n");
  }

  function initTicketPage() {
    const cfg = CONFIG.ticketPage;
    $("#ticket-title").textContent = cfg.title;
    $("#ticket-subtitle").textContent = cfg.subtitle;
    $("#itinerary-btn-text").textContent = cfg.itineraryButtonText;
    $("#confirm-stamp-text").textContent = cfg.stampButtonText;
    $("#copy-summary-text").textContent = cfg.copyButtonText;

    // Time-of-day toggle buttons
    const timeSwitch = $("#time-switch");
    cfg.timeSlots.forEach((slot, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.role = "tab";
      btn.className = `segment-btn ${idx === 0 ? "active" : ""}`;
      btn.textContent = slot.label;
      btn.addEventListener("click", () => {
        if (state.timeSlotIndex === idx) return;
        state.timeSlotIndex = idx;
        renderTicketView(true);
      });
      timeSwitch.appendChild(btn);
    });

    // Dress-code chips
    const dressWrap = $("#dress-chips");
    cfg.dressCodes.forEach((dc, idx) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = `dress-chip ${idx === 0 ? "active" : ""}`;
      chip.innerHTML = `<svg class="ico ico-xs"><use href="#${dc.icon}" /></svg><span>${dc.label}</span>`;
      chip.addEventListener("click", () => {
        state.dressIndex = idx;
        $$("#dress-chips .dress-chip").forEach((el, i) => el.classList.toggle("active", i === idx));
        $("#ticket-dress-display").textContent = dc.label;
        if (window.gsap) {
          window.gsap.fromTo(
            "#ticket-dress-display",
            { scale: 0.9, opacity: 0.5 },
            { scale: 1, opacity: 1, duration: 0.25, ease: "back.out(1.8)" }
          );
        }
      });
      dressWrap.appendChild(chip);
    });

    // Secret Itinerary Accordion
    const accBtn = $("#itinerary-toggle");
    const accPanel = $("#itinerary-panel");
    accBtn.addEventListener("click", () => {
      state.itineraryOpen = !state.itineraryOpen;
      accBtn.setAttribute("aria-expanded", String(state.itineraryOpen));
      accPanel.classList.toggle("open", state.itineraryOpen);
    });

    // Confirm Rubber Stamp Seal
    const stampBtn = $("#confirm-stamp-btn");
    const stampSeal = $("#rubber-stamp");
    const copyBtn = $("#copy-summary-btn");

    stampBtn.addEventListener("click", () => {
      state.ticketStamped = true;
      CuteAudio.stamp();
      stampSeal.classList.remove("hidden", "slam-in");
      void stampSeal.offsetWidth;
      stampSeal.classList.add("slam-in");

      stampBtn.classList.add("confirmed");
      $("#confirm-stamp-text").textContent = cfg.stampedButtonText;
      copyBtn.classList.remove("hidden");

      fireConfetti({ particleCount: 70, angle: 60, spread: 62, origin: { x: 0.1, y: 0.72 } });
      fireConfetti({ particleCount: 70, angle: 120, spread: 62, origin: { x: 0.9, y: 0.72 } });
      showToast("Đã đóng dấu Chốt Kèo Tết 2027 thành công!");
    });

    // Copy Confirmation Message
    copyBtn.addEventListener("click", async () => {
      const msg = buildCopySummaryMessage();
      try {
        await navigator.clipboard.writeText(msg);
        showToast("Đã sao chép tin nhắn chốt kèo — gửi liền cho bạn thân nhé!");
      } catch (_) {
        // Fallback for file:// environments where clipboard API might be restricted
        const ta = document.createElement("textarea");
        ta.value = msg;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
        showToast("Đã sao chép tin nhắn chốt kèo rồi nè!");
      }
    });

    renderTicketView(false);
  }

  // ==========================================================================
  // BACKGROUND MUSIC PLAYER UI (index.html Kawaii Popover)
  // ==========================================================================
  function initBackgroundMusicUI() {
    const engine = window.TetBgMusic;
    const menuBtn = $("#music-menu-btn");
    const btnIconUse = $("#music-btn-icon use");
    const popover = $("#music-popover");
    const closeBtn = $("#music-pop-close-btn");
    const discBadge = $("#music-disc-badge");
    const statusKicker = $("#music-status-kicker");
    const nowTitle = $("#music-now-title");
    const playToggleBtn = $("#music-play-toggle-btn");
    const playToggleIcoUse = $("#music-play-toggle-ico use");
    const playToggleText = $("#music-play-toggle-text");
    const trackList = $("#music-track-list");
    const volumeSlider = $("#music-volume-slider");
    const volumeVal = $("#music-volume-val");

    if (!engine || !menuBtn || !popover || !trackList) return;

    let popoverOpen = false;
    let announcedAutoStart = false;

    function setPopoverOpen(open) {
      popoverOpen = Boolean(open);
      popover.classList.toggle("hidden", !popoverOpen);
      menuBtn.classList.toggle("is-open", popoverOpen);
      menuBtn.setAttribute("aria-expanded", String(popoverOpen));
    }

    function renderTrackItems(musicState) {
      trackList.innerHTML = "";
      musicState.tracks.forEach((track, idx) => {
        const isActive = idx === musicState.currentTrackIndex;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.role = "radio";
        btn.setAttribute("aria-checked", String(isActive));
        btn.className = `music-track-item${isActive ? " active" : ""}${isActive && musicState.isPlaying ? " playing" : ""}`;
        btn.innerHTML = `
          <span class="music-track-dot" aria-hidden="true">
            <svg class="ico ico-xs"><use href="#ico-music" /></svg>
            <span class="music-eq-bars"><span></span><span></span><span></span></span>
          </span>
          <span class="music-track-copy">
            <span class="music-track-name-row">
              <span class="music-track-name">${track.title}</span>
              ${track.badge ? `<span class="music-track-badge">${track.badge}</span>` : ""}
            </span>
            <span class="music-track-sub">${track.subtitle || ""}</span>
          </span>
          ${track.duration ? `<span class="music-track-dur">${track.duration}</span>` : ""}
        `;
        btn.addEventListener("click", () => {
          const prevState = engine.getState();
          const prevId = prevState.currentTrack.id;
          const wasPlaying = prevState.isPlaying;
          const chosen = engine.selectTrack(track.id, true);
          if (chosen.id !== prevId) {
            showToast(`Đã đổi nhạc: ${chosen.title} ♪`);
          } else if (!wasPlaying) {
            showToast(`Đang phát: ${chosen.title} ♪`);
          }
        });
        trackList.appendChild(btn);
      });
    }

    function syncMusicUI(musicState, eventType, detail) {
      const track = musicState.currentTrack;
      const pct = Math.round(musicState.volume * 100);

      menuBtn.classList.toggle("is-playing", musicState.isPlaying);
      menuBtn.classList.toggle("is-waiting", !musicState.isPlaying && musicState.waitingForGesture);
      menuBtn.classList.toggle("is-paused", !musicState.isPlaying && musicState.userPaused);

      if (btnIconUse) {
        btnIconUse.setAttribute(
          "href",
          !musicState.isPlaying && musicState.userPaused ? "#ico-music-off" : "#ico-music"
        );
      }

      if (discBadge) {
        discBadge.classList.toggle("spinning", musicState.isPlaying);
      }
      if (statusKicker) {
        if (musicState.isPlaying) {
          statusKicker.textContent = "ĐANG PHÁT NHẠC NỀN ♪";
        } else if (musicState.userPaused) {
          statusKicker.textContent = "NHẠC NỀN ĐANG TẠM DỪNG";
        } else {
          statusKicker.textContent = "NHẠC NỀN TẾT 2027";
        }
      }
      if (nowTitle && track) {
        nowTitle.textContent = track.title;
      }

      if (playToggleBtn) {
        playToggleBtn.classList.toggle("is-playing", musicState.isPlaying);
      }
      if (playToggleIcoUse) {
        playToggleIcoUse.setAttribute("href", musicState.isPlaying ? "#ico-pause" : "#ico-play");
      }
      if (playToggleText) {
        playToggleText.textContent = musicState.isPlaying ? "Tạm dừng" : "Phát nhạc";
      }

      if (volumeSlider && document.activeElement !== volumeSlider) {
        volumeSlider.value = String(pct);
      }
      if (volumeVal) {
        volumeVal.textContent = `${pct}%`;
      }

      if (eventType !== "volume") {
        renderTrackItems(musicState);
      }

      if (eventType === "started" && detail && detail.fromAutoUnlock && !detail.silent && !announcedAutoStart) {
        announcedAutoStart = true;
        showToast(`Đang phát nhạc nền: ${track.title} ♪`);
      } else if (eventType === "error") {
        showToast("Không tải được file nhạc nền rồi cậu ơi!");
      }
    }

    menuBtn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      const st = engine.getState();
      // If autoplay was waiting for a first gesture, opening the button starts music smoothly too
      if (!popoverOpen && !st.isPlaying && !st.userPaused) {
        engine.play({ fromUserToggle: true });
      }
      setPopoverOpen(!popoverOpen);
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", () => setPopoverOpen(false));
    }

    if (playToggleBtn) {
      playToggleBtn.addEventListener("click", () => {
        const willPlay = engine.toggle();
        const title = engine.getCurrentTrack().title;
        showToast(willPlay ? `Đang phát: ${title} ♪` : "Đã tạm dừng nhạc nền");
      });
    }

    if (volumeSlider) {
      volumeSlider.addEventListener("input", () => {
        const nextPct = Number(volumeSlider.value);
        engine.setVolume(nextPct / 100);
        if (volumeVal) volumeVal.textContent = `${nextPct}%`;
      });
    }

    // Close popover when clicking outside or pressing Escape
    document.addEventListener("click", (ev) => {
      if (!popoverOpen) return;
      const target = ev.target;
      if (target && typeof target.closest === "function" && target.closest("[data-music-control]")) {
        return;
      }
      setPopoverOpen(false);
    });

    document.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape" && popoverOpen) {
        setPopoverOpen(false);
      }
    });

    // Save exact music timestamp right before navigating to the 3D pages
    [
      "#rose-3d-top-link",
      "#rose-portal-card",
      "#sky-box-3d-top-link",
      "#sky-box-portal-card",
      "#portrait-code-3d-top-link",
      "#portrait-portal-card",
    ].forEach((sel) => {
      const link = $(sel);
      if (link) {
        link.addEventListener("click", () => engine.persist());
      }
    });

    engine.subscribe(syncMusicUI);
  }

  // ==========================================================================
  // BOOTSTRAP
  // ==========================================================================
  document.addEventListener("DOMContentLoaded", () => {
    SnowEngine.init();
    initGlobalNavigation();
    initCustomAvatarCharm();
    initBackgroundMusicUI();
    initPiggyPage();
    initLixiPage();
    initMenuPage();
    initGalleryPage();
    initTicketPage();
  });
})();
