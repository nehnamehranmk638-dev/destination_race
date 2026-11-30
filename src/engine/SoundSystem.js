/**
 * SoundSystem - Offline Web Audio API Synthesizer & BGM Generator
 * Provides realistic game action SFX and an optional background music loop.
 * 100% zero external assets required.
 */
export class SoundSystem {
  constructor() {
    this.audioCtx = null;
    this.muted = false;
    this.bgmMuted = false;
    this.bgmTimer = null;
    this.bgmStep = 0;

    // Check localStorage if available
    try {
      const storedMute = localStorage.getItem('destination_race_muted');
      if (storedMute !== null) {
        this.muted = storedMute === 'true';
      }
      const storedBgmMute = localStorage.getItem('destination_race_bgm_muted');
      if (storedBgmMute !== null) {
        this.bgmMuted = storedBgmMute === 'true';
      }
    } catch (e) {}
  }

  init() {
    if (!this.audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        this.audioCtx = new AudioContextClass();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  isMuted() {
    return this.muted;
  }

  isBgmMuted() {
    return this.bgmMuted;
  }

  toggleMute() {
    this.muted = !this.muted;
    try {
      localStorage.setItem('destination_race_muted', String(this.muted));
    } catch (e) {}
    if (this.muted && !this.bgmMuted) {
      this.stopBgm();
    }
    return this.muted;
  }

  toggleBgm() {
    this.bgmMuted = !this.bgmMuted;
    try {
      localStorage.setItem('destination_race_bgm_muted', String(this.bgmMuted));
    } catch (e) {}
    if (this.bgmMuted) {
      this.stopBgm();
    } else {
      this.startBgm();
    }
    return !this.bgmMuted;
  }

  playTone(freq, type = 'sine', duration = 0.15, gain = 0.15, decay = 0.1) {
    if (this.muted) return;
    this.init();
    if (!this.audioCtx) return;

    try {
      const osc = this.audioCtx.createOscillator();
      const gainNode = this.audioCtx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime);

      gainNode.gain.setValueAtTime(gain, this.audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, this.audioCtx.currentTime + duration);

      osc.connect(gainNode);
      gainNode.connect(this.audioCtx.destination);

      osc.start();
      osc.stop(this.audioCtx.currentTime + duration);
    } catch (err) {
      console.warn('Audio playback error:', err);
    }
  }

  playClick() {
    if (this.muted) return;
    this.playTone(600, 'triangle', 0.05, 0.08);
  }

  playTapTurn() {
    if (this.muted) return;
    this.init();
    if (!this.audioCtx) return;
    // Metallic tap squeak
    this.playTone(450, 'square', 0.08, 0.08);
    setTimeout(() => this.playTone(720, 'sine', 0.1, 0.1), 50);
  }

  playWaterStop() {
    if (this.muted) return;
    this.init();
    if (!this.audioCtx) return;
    // Water pop & droplet
    [550, 880, 1100].forEach((f, i) => {
      setTimeout(() => this.playTone(f, 'sine', 0.12, 0.1), i * 40);
    });
  }

  playBinChomp() {
    if (this.muted) return;
    this.init();
    if (!this.audioCtx) return;
    // Satisfying chomp & sparkle
    this.playTone(180, 'triangle', 0.12, 0.15);
    setTimeout(() => this.playTone(600, 'sine', 0.1, 0.1), 80);
    setTimeout(() => this.playTone(900, 'sine', 0.15, 0.12), 160);
  }

  playPaperFold() {
    if (this.muted) return;
    this.init();
    if (!this.audioCtx) return;
    // Crisp paper fold swoosh
    this.playTone(850, 'sawtooth', 0.04, 0.04);
    setTimeout(() => this.playTone(1100, 'triangle', 0.06, 0.06), 40);
  }

  playWrapperCrinkle() {
    if (this.muted) return;
    this.init();
    if (!this.audioCtx) return;
    // Crinkle rustle
    [900, 1200, 800, 1400].forEach((f, idx) => {
      setTimeout(() => this.playTone(f, 'square', 0.03, 0.03), idx * 30);
    });
  }

  playClothFold() {
    if (this.muted) return;
    this.init();
    if (!this.audioCtx) return;
    this.playTone(320, 'sine', 0.1, 0.08);
    setTimeout(() => this.playTone(480, 'sine', 0.12, 0.1), 60);
  }

  playGateLocked() {
    if (this.muted) return;
    this.init();
    if (!this.audioCtx) return;
    // Heavy wooden/metal gate rattle thud
    this.playTone(120, 'sawtooth', 0.15, 0.18);
    setTimeout(() => this.playTone(90, 'triangle', 0.2, 0.15), 100);
  }

  playPositive() {
    if (this.muted) return;
    this.init();
    if (!this.audioCtx) return;

    // +5 Points Sparkle Arpeggio
    const notes = [
      { f: 523.25, d: 0.12 }, // C5
      { f: 659.25, d: 0.12 }, // E5
      { f: 783.99, d: 0.15 }, // G5
      { f: 1046.50, d: 0.3 }  // C6
    ];

    notes.forEach((note, i) => {
      setTimeout(() => {
        this.playTone(note.f, 'triangle', note.d, 0.14);
      }, i * 65);
    });
  }

  playNegative() {
    if (this.muted) return;
    this.init();
    if (!this.audioCtx) return;

    // -1 Point Gentle Warning Thud
    try {
      const osc = this.audioCtx.createOscillator();
      const gainNode = this.audioCtx.createGain();

      osc.type = 'sine';
      const now = this.audioCtx.currentTime;
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(130, now + 0.25);

      gainNode.gain.setValueAtTime(0.14, now);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

      osc.connect(gainNode);
      gainNode.connect(this.audioCtx.destination);

      osc.start(now);
      osc.stop(now + 0.3);
    } catch (err) {}
  }

  playDepleted() {
    this.playNegative();
  }

  playWin() {
    if (this.muted) return;
    this.init();
    if (!this.audioCtx) return;

    const fanfare = [
      { f: 523.25, t: 0, d: 0.12 },
      { f: 659.25, t: 120, d: 0.12 },
      { f: 783.99, t: 240, d: 0.12 },
      { f: 1046.50, t: 360, d: 0.35 },
      { f: 880.00, t: 550, d: 0.15 },
      { f: 1046.50, t: 720, d: 0.6 }
    ];

    fanfare.forEach(item => {
      setTimeout(() => {
        this.playTone(item.f, 'triangle', item.d, 0.18);
      }, item.t);
    });
  }

  playUnlock() {
    if (this.muted) return;
    this.init();
    if (!this.audioCtx) return;

    const notes = [523.25, 659.25, 783.99, 1046.50];
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        this.playTone(freq, 'sine', 0.1, 0.08);
      }, idx * 55);
    });
  }

  /* ================= BACKGROUND MUSIC SYNTHESIZER ================= */
  startBgm() {
    if (this.bgmMuted || this.muted) return;
    this.init();
    if (!this.audioCtx || this.bgmTimer) return;

    // Upbeat, peaceful pentatonic melody loop: C5, D5, E5, G5, A5
    const melody = [
      523.25, 0, 659.25, 783.99,
      659.25, 523.25, 587.33, 0,
      659.25, 783.99, 880.00, 783.99,
      659.25, 587.33, 523.25, 0
    ];

    this.bgmTimer = setInterval(() => {
      if (this.bgmMuted || this.muted || !this.audioCtx) return;
      const note = melody[this.bgmStep % melody.length];
      if (note > 0) {
        this.playTone(note, 'sine', 0.18, 0.035);
      }
      this.bgmStep++;
    }, 280);
  }

  stopBgm() {
    if (this.bgmTimer) {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }
}
