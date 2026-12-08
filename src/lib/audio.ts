import { ALL_WORDS } from '../data/themes';

const PHRASE_URLS = {
  great: '/audio/great.mp3',
  awesome: '/audio/awesome.mp3',
  yay: '/audio/yay.mp3',
  oops: '/audio/oops.mp3',
  new_sticker: '/audio/new_sticker.mp3',
  lets_play: '/audio/lets_play.mp3',
} as const;

export type PhraseKey = keyof typeof PHRASE_URLS;

class AudioEngine {
  private ctx: AudioContext | null = null;
  private buffers = new Map<string, AudioBuffer>();
  private loadingPromises = new Map<string, Promise<AudioBuffer | null>>();
  private activeSpeechSource: AudioBufferSourceNode | null = null;
  private activeHtmlAudio: HTMLAudioElement | null = null;
  private preloaded = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    return this.ctx;
  }

  /**
   * Must be called inside a user gesture handler (tap/click) on iPad Safari.
   */
  async unlock(): Promise<void> {
    const ctx = this.ensureContext();
    if (!ctx) return;

    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        // Ignore resume failure outside gesture
      }
    }

    // Play silent 1-sample buffer to fully unlock iOS Web Audio
    try {
      const buffer = ctx.createBuffer(1, 1, 22050);
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(ctx.destination);
      source.start(0);
    } catch {
      // Ignore
    }

    if (!this.preloaded) {
      this.preloaded = true;
      this.preloadUrls([
        ...Object.values(PHRASE_URLS),
        ...ALL_WORDS.map((w) => w.audioUrl),
      ]);
    }
  }

  preloadUrls(urls: string[]): void {
    for (const url of urls) {
      void this.loadBuffer(url);
    }
  }

  private async loadBuffer(url: string): Promise<AudioBuffer | null> {
    const cached = this.buffers.get(url);
    if (cached) return cached;

    const inFlight = this.loadingPromises.get(url);
    if (inFlight) return inFlight;

    const promise = (async () => {
      const ctx = this.ensureContext();
      if (!ctx) return null;
      try {
        const res = await fetch(url);
        if (!res.ok) return null;
        const arr = await res.arrayBuffer();
        const decoded = await ctx.decodeAudioData(arr);
        this.buffers.set(url, decoded);
        return decoded;
      } catch {
        return null;
      } finally {
        this.loadingPromises.delete(url);
      }
    })();

    this.loadingPromises.set(url, promise);
    return promise;
  }

  private stopCurrentSpeech(): void {
    if (this.activeSpeechSource) {
      try {
        this.activeSpeechSource.stop();
      } catch {
        // Already stopped
      }
      this.activeSpeechSource = null;
    }
    if (this.activeHtmlAudio) {
      try {
        this.activeHtmlAudio.pause();
        this.activeHtmlAudio.currentTime = 0;
      } catch {
        // Ignore
      }
      this.activeHtmlAudio = null;
    }
  }

  async playVoiceUrl(url: string, fallbackText?: string): Promise<void> {
    const ctx = this.ensureContext();
    this.stopCurrentSpeech();

    if (ctx) {
      if (ctx.state === 'suspended') {
        try {
          await ctx.resume();
        } catch {
          // Ignore
        }
      }

      const buffer = await this.loadBuffer(url);
      if (buffer && ctx.state === 'running') {
        const source = ctx.createBufferSource();
        source.buffer = buffer;
        source.connect(ctx.destination);
        source.onended = () => {
          if (this.activeSpeechSource === source) {
            this.activeSpeechSource = null;
          }
        };
        this.activeSpeechSource = source;
        source.start(0);
        return;
      }
    }

    // Fallback 1: HTMLAudioElement
    try {
      const audio = new Audio(url);
      this.activeHtmlAudio = audio;
      await audio.play();
      return;
    } catch {
      // Fallback 2: Web Speech API
      if (fallbackText && typeof window !== 'undefined' && 'speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
          const utter = new SpeechSynthesisUtterance(fallbackText);
          utter.lang = 'en-US';
          utter.rate = 0.9;
          window.speechSynthesis.speak(utter);
        } catch {
          // Ignore
        }
      }
    }
  }

  async playPhrase(key: PhraseKey): Promise<void> {
    await this.playVoiceUrl(PHRASE_URLS[key]);
  }

  // === Synthesized Zero-Latency Sound Effects ===

  playFlipSfx(enabled: boolean): void {
    if (!enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(620, now + 0.08);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.11);
  }

  playMatchSfx(enabled: boolean): void {
    if (!enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const notes = [523.25, 659.25, 783.99]; // C5 - E5 - G5
    const now = ctx.currentTime;
    notes.forEach((freq, idx) => {
      const start = now + idx * 0.075;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.18, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.24);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.25);
    });
  }

  playSoftBoopSfx(enabled: boolean): void {
    if (!enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(280, now);
    osc.frequency.exponentialRampToValueAtTime(210, now + 0.14);
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.17);
  }

  playFanfareSfx(enabled: boolean): void {
    if (!enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const melody = [523.25, 659.25, 783.99, 1046.5]; // C5 E5 G5 C6
    const now = ctx.currentTime;
    melody.forEach((freq, idx) => {
      const start = now + idx * 0.1;
      const dur = idx === melody.length - 1 ? 0.45 : 0.18;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.2, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + dur + 0.02);
    });
  }
}

export const audioEngine = new AudioEngine();
