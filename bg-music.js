/**
 * ============================================================================
 * SHARED BACKGROUND MUSIC ENGINE — ĐÓN TẾT 2027
 * - Default track: background-music-default.mp3 (switchable to background-music.mp3)
 * - Smooth volume fade-in / fade-out (safe on iOS where audio.volume is read-only)
 * - Smart browser autoplay + automatic unlock on first user interaction
 * - Seamless track & timestamp continuity across index.html <-> rose-3d.html
 * - Pauses gently when tab is hidden, resumes on return
 * ============================================================================
 */
(function () {
  "use strict";

  const STORAGE_KEY = "tet2027_bgm_session_v1";

  const FALLBACK_CONFIG = {
    defaultTrackId: "default",
    defaultVolume: 0.45,
    autoplayOnFirstInteraction: true,
    tracks: [
      {
        id: "default",
        title: "Phép Màu Tình Yêu",
        subtitle: "爱的魔法 • Kim Sa",
        badge: "Mặc định",
        duration: "03:10",
        src: "background-music-default.mp3",
      },
      {
        id: "tieu-dao",
        title: "Tiêu Dao Tuyệt Nhất",
        subtitle: "逍遥最好 • Như Ý Cát Tường OST",
        badge: "Nhạc 2",
        duration: "03:58",
        src: "background-music.mp3",
      },
    ],
  };

  function clamp(num, min, max) {
    return Math.min(max, Math.max(min, num));
  }

  function readSessionState() {
    try {
      const raw = window.sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : null;
    } catch (_) {
      return null;
    }
  }

  function writeSessionState(payload) {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (_) {}
  }

  function createMusicEngine() {
    const rawCfg = (window.TET_CONFIG && window.TET_CONFIG.music) || {};
    const tracks =
      Array.isArray(rawCfg.tracks) && rawCfg.tracks.length > 0
        ? rawCfg.tracks.slice()
        : FALLBACK_CONFIG.tracks.slice();

    const defaultTrackId = rawCfg.defaultTrackId || tracks[0].id;
    const defaultVolume =
      typeof rawCfg.defaultVolume === "number"
        ? clamp(rawCfg.defaultVolume, 0.05, 1)
        : FALLBACK_CONFIG.defaultVolume;
    const autoplayOnFirstInteraction =
      rawCfg.autoplayOnFirstInteraction !== undefined
        ? Boolean(rawCfg.autoplayOnFirstInteraction)
        : true;

    const saved = readSessionState();

    // Determine initial track (default to background-music-default.mp3 unless switched in this session)
    let currentTrackIndex = tracks.findIndex((t) => t.id === defaultTrackId);
    if (currentTrackIndex < 0) currentTrackIndex = 0;

    let pendingSeekTime = 0;
    if (saved && typeof saved.trackId === "string") {
      const savedIdx = tracks.findIndex((t) => t.id === saved.trackId);
      if (savedIdx >= 0) {
        currentTrackIndex = savedIdx;
        if (typeof saved.currentTime === "number" && isFinite(saved.currentTime) && saved.currentTime > 0) {
          pendingSeekTime = saved.currentTime;
        }
      }
    }

    let targetVolume =
      saved && typeof saved.volume === "number" && isFinite(saved.volume)
        ? clamp(saved.volume, 0, 1)
        : defaultVolume;

    let userPaused = Boolean(saved && saved.userPaused === true);
    let isPlaying = false;
    let waitingForGesture = false;
    let pausedByVisibility = false;
    let gestureArmed = false;
    let fadeRaf = null;
    let lastSavedAt = 0;
    const listeners = new Set();

    // Create HTMLAudioElement (works reliably over both http(s):// and file://)
    const audio = new Audio();
    audio.preload = "auto";
    audio.loop = true;
    audio.playsInline = true;
    try {
      audio.volume = targetVolume;
    } catch (_) {}

    function getCurrentTrack() {
      return tracks[currentTrackIndex] || tracks[0];
    }

    function getState() {
      return {
        tracks,
        currentTrackIndex,
        currentTrack: getCurrentTrack(),
        isPlaying,
        userPaused,
        waitingForGesture,
        volume: targetVolume,
        currentTime: audio.currentTime || 0,
        duration: isFinite(audio.duration) ? audio.duration : 0,
      };
    }

    function emit(eventType, detail) {
      const snapshot = getState();
      listeners.forEach((fn) => {
        try {
          fn(snapshot, eventType, detail);
        } catch (_) {}
      });
    }

    function persist(force = false) {
      const now = Date.now();
      if (!force && now - lastSavedAt < 800) return;
      lastSavedAt = now;
      const track = getCurrentTrack();
      writeSessionState({
        trackId: track.id,
        currentTime: isFinite(audio.currentTime) ? audio.currentTime : 0,
        volume: targetVolume,
        userPaused,
        shouldPlay: !userPaused && (isPlaying || pausedByVisibility),
        updatedAt: now,
      });
    }

    function stopFade() {
      if (fadeRaf !== null) {
        cancelAnimationFrame(fadeRaf);
        fadeRaf = null;
      }
    }

    function fadeVolume(fromVol, toVol, durationMs, onDone) {
      stopFade();
      const start = performance.now();
      try {
        audio.volume = clamp(fromVol, 0, 1);
      } catch (_) {
        if (onDone) onDone();
        return;
      }

      if (durationMs <= 0) {
        try {
          audio.volume = clamp(toVol, 0, 1);
        } catch (_) {}
        if (onDone) onDone();
        return;
      }

      function step(now) {
        const t = clamp((now - start) / durationMs, 0, 1);
        const eased = 1 - Math.pow(1 - t, 2);
        try {
          audio.volume = clamp(fromVol + (toVol - fromVol) * eased, 0, 1);
        } catch (_) {}
        if (t < 1) {
          fadeRaf = requestAnimationFrame(step);
        } else {
          fadeRaf = null;
          if (onDone) onDone();
        }
      }

      fadeRaf = requestAnimationFrame(step);
    }

    function applyPendingSeek() {
      if (pendingSeekTime > 0 && isFinite(audio.duration) && audio.duration > 2) {
        try {
          audio.currentTime = Math.min(pendingSeekTime, Math.max(0, audio.duration - 1));
        } catch (_) {}
        pendingSeekTime = 0;
      }
    }

    function applyTrackSource(track, seekSeconds) {
      pendingSeekTime = seekSeconds > 0 ? seekSeconds : 0;
      audio.src = track.src;
      audio.load();
    }

    audio.addEventListener("loadedmetadata", applyPendingSeek);
    audio.addEventListener("canplay", applyPendingSeek);

    audio.addEventListener("play", () => {
      isPlaying = true;
      waitingForGesture = false;
      emit("play");
      persist(true);
    });

    audio.addEventListener("pause", () => {
      isPlaying = false;
      emit("pause");
      persist(true);
    });

    audio.addEventListener("timeupdate", () => {
      persist(false);
    });

    audio.addEventListener("error", () => {
      isPlaying = false;
      waitingForGesture = false;
      emit("error", { track: getCurrentTrack() });
    });

    // Global first-interaction autoplay unlock (click/touchend/keydown are iOS-Safari safe)
    function disarmGestureUnlock() {
      if (!gestureArmed) return;
      gestureArmed = false;
      document.removeEventListener("click", handleFirstGesture, true);
      document.removeEventListener("touchend", handleFirstGesture, true);
      document.removeEventListener("keydown", handleFirstGesture, true);
    }

    function handleFirstGesture(ev) {
      // If user clicked directly on a music control element, let that button handle it cleanly
      const target = ev && ev.target;
      if (target && typeof target.closest === "function" && target.closest("[data-music-control]")) {
        disarmGestureUnlock();
        return;
      }
      disarmGestureUnlock();
      if (!userPaused && audio.paused) {
        play({ fromAutoUnlock: true });
      }
    }

    function armGestureUnlock() {
      if (gestureArmed || userPaused || !autoplayOnFirstInteraction) return;
      gestureArmed = true;
      waitingForGesture = true;
      document.addEventListener("click", handleFirstGesture, { capture: true, passive: true });
      document.addEventListener("touchend", handleFirstGesture, { capture: true, passive: true });
      document.addEventListener("keydown", handleFirstGesture, { capture: true, passive: true });
      emit("waiting");
    }

    function play(options = {}) {
      const { fromAutoUnlock = false, fromUserToggle = false, silent = false } = options;
      stopFade();
      userPaused = false;
      pausedByVisibility = false;
      disarmGestureUnlock();

      const startVol = targetVolume > 0.04 ? Math.min(0.03, targetVolume) : targetVolume;
      try {
        audio.volume = startVol;
      } catch (_) {}

      let playPromise;
      try {
        playPromise = audio.play();
      } catch (err) {
        playPromise = Promise.reject(err);
      }

      return Promise.resolve(playPromise)
        .then(() => {
          isPlaying = true;
          waitingForGesture = false;
          fadeVolume(startVol, targetVolume, 460);
          persist(true);
          emit("started", { fromAutoUnlock, fromUserToggle, silent, track: getCurrentTrack() });
          return true;
        })
        .catch(() => {
          isPlaying = false;
          if (!fromUserToggle && autoplayOnFirstInteraction) {
            armGestureUnlock();
          } else {
            emit("blocked");
          }
          return false;
        });
    }

    function pause(options = {}) {
      const { explicit = true, fade = true } = options;
      if (explicit) {
        userPaused = true;
        pausedByVisibility = false;
        waitingForGesture = false;
        disarmGestureUnlock();
      }

      const currentVol = typeof audio.volume === "number" ? audio.volume : targetVolume;
      if (!audio.paused && fade && currentVol > 0.02) {
        fadeVolume(currentVol, 0.001, 160, () => {
          audio.pause();
          try {
            audio.volume = targetVolume;
          } catch (_) {}
          isPlaying = false;
          persist(true);
          emit("stopped", { explicit });
        });
      } else {
        stopFade();
        audio.pause();
        try {
          audio.volume = targetVolume;
        } catch (_) {}
        isPlaying = false;
        persist(true);
        emit("stopped", { explicit });
      }
    }

    function toggle() {
      if (isPlaying || !audio.paused) {
        pause({ explicit: true, fade: true });
        return false;
      }
      play({ fromUserToggle: true });
      return true;
    }

    function selectTrack(trackIdOrIndex, autoPlay = true) {
      let nextIndex = -1;
      if (typeof trackIdOrIndex === "number") {
        if (trackIdOrIndex >= 0 && trackIdOrIndex < tracks.length) {
          nextIndex = trackIdOrIndex;
        }
      } else {
        nextIndex = tracks.findIndex((t) => t.id === trackIdOrIndex);
      }
      if (nextIndex < 0) return getCurrentTrack();

      const sameTrack = nextIndex === currentTrackIndex;
      currentTrackIndex = nextIndex;
      const track = getCurrentTrack();

      if (sameTrack) {
        if (autoPlay && audio.paused) {
          play({ fromUserToggle: true });
        }
        emit("trackchange", { track, sameTrack: true });
        persist(true);
        return track;
      }

      stopFade();
      audio.pause();
      applyTrackSource(track, 0);
      emit("trackchange", { track, sameTrack: false });
      persist(true);

      if (autoPlay) {
        play({ fromUserToggle: true });
      }
      return track;
    }

    function nextTrack() {
      const nextIdx = (currentTrackIndex + 1) % tracks.length;
      return selectTrack(nextIdx, true);
    }

    function setVolume(vol) {
      stopFade();
      targetVolume = clamp(Number(vol), 0, 1);
      try {
        audio.volume = targetVolume;
      } catch (_) {}
      persist(true);
      emit("volume");
    }

    function subscribe(fn) {
      if (typeof fn !== "function") return () => {};
      listeners.add(fn);
      fn(getState(), "init");
      return () => listeners.delete(fn);
    }

    // Pause gently when browser tab goes to background, resume on return
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        if (!audio.paused) {
          pausedByVisibility = true;
          persist(true);
          pause({ explicit: false, fade: false });
        }
      } else if (pausedByVisibility && !userPaused) {
        pausedByVisibility = false;
        play({ silent: true });
      }
    });

    // Save exact timestamp right before navigating between index.html <-> rose-3d.html
    window.addEventListener("pagehide", () => {
      persist(true);
    });

    // Initialize audio element with default (or session-restored) track
    applyTrackSource(getCurrentTrack(), pendingSeekTime);

    function startInitialPlayback() {
      if (userPaused) {
        emit("ready");
        return;
      }
      // Attempt autoplay immediately; if browser blocks it, arm smooth first-gesture unlock
      play({ fromAutoUnlock: true, silent: true });
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", startInitialPlayback, { once: true });
    } else {
      startInitialPlayback();
    }

    return {
      getState,
      getTracks: () => tracks.slice(),
      getCurrentTrack,
      play,
      pause,
      toggle,
      selectTrack,
      nextTrack,
      setVolume,
      subscribe,
      persist: () => persist(true),
    };
  }

  window.TetBgMusic = createMusicEngine();
})();
