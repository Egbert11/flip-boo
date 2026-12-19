const PHRASE_URLS = {
  great: '/audio/phrases/great.mp3',
  awesome: '/audio/phrases/awesome.mp3',
  yay: '/audio/phrases/yay.mp3',
  oops: '/audio/phrases/oops.mp3',
  new_sticker: '/audio/phrases/new_sticker.mp3',
  lets_play: '/audio/phrases/lets_play.mp3',
} as const;

export type PhraseKey = keyof typeof PHRASE_URLS;

const PHRASE_TEXTS: Record<PhraseKey, string> = {
  great: 'Great!',
  awesome: 'Awesome!',
  yay: 'Yay!',
  oops: 'Oops, try again!',
  new_sticker: 'You got a new sticker!',
  lets_play: "Let's play!",
};

// Tiny silent WAV used to unlock a single reusable HTMLAudioElement inside a user gesture on iOS Safari.
const SILENT_WAV_DATA_URI =
  'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

function ensurePlaybackAudioSession(): void {
  if (typeof navigator === 'undefined') return;
  const nav = navigator as Navigator & { audioSession?: { type: string } };
  if (nav.audioSession && nav.audioSession.type !== 'playback') {
    try {
      nav.audioSession.type = 'playback';
    } catch {
      // Ignore unsupported audioSession mutation
    }
  }
}

/**
 * Derive the matching Chinese MP3 URL from an English word audio URL.
 */
export function deriveZhAudioUrl(enUrl: string): string | null {
  if (enUrl.includes('/audio/prek/')) {
    return enUrl.replace('/audio/prek/', '/audio/prek-zh/');
  }
  if (enUrl.includes('/audio/k12/')) {
    return enUrl.replace('/audio/k12/', '/audio/k12-zh/');
  }
  return null;
}

class AudioEngine {
  private ctx: AudioContext | null = null;
  private buffers = new Map<string, AudioBuffer>();
  private loadingPromises = new Map<string, Promise<AudioBuffer | null>>();
  private objectUrls = new Map<string, string>();
  private blobLoadingPromises = new Map<string, Promise<string | null>>();
  private activeSpeechSource: AudioBufferSourceNode | null = null;
  private activeSpeechCancel: (() => void) | null = null;
  private activeSpeechPromise: Promise<void> = Promise.resolve();
  private sharedAudio: HTMLAudioElement | null = null;
  private sharedAudioUnlocked = false;
  private speechGeneration = 0;
  private phrasesPreloaded = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    ensurePlaybackAudioSession();
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    return this.ctx;
  }

  private ensureSharedAudio(): HTMLAudioElement | null {
    if (typeof Audio === 'undefined') return null;
    if (!this.sharedAudio) {
      const audio = new Audio();
      audio.preload = 'auto';
      audio.setAttribute('playsinline', '');
      this.sharedAudio = audio;
    }
    return this.sharedAudio;
  }

  /**
   * Must be called synchronously inside a user gesture handler (tap/click) on iPad Safari.
   */
  unlock(primeHtmlAudio = true): Promise<void> {
    ensurePlaybackAudioSession();

    const audio = this.ensureSharedAudio();
    if (primeHtmlAudio && audio && !this.sharedAudioUnlocked) {
      this.sharedAudioUnlocked = true;
      try {
        audio.src = SILENT_WAV_DATA_URI;
        const p = audio.play();
        if (p && typeof p.catch === 'function') {
          void p.catch(() => {
            this.sharedAudioUnlocked = false;
          });
        }
      } catch {
        this.sharedAudioUnlocked = false;
      }
    }

    const ctx = this.ensureContext();
    if (!ctx) return Promise.resolve();

    const resumePromise =
      ctx.state === 'suspended'
        ? ctx.resume().catch(() => {
            // Ignore resume failure outside gesture
          })
        : Promise.resolve();

    try {
      const buffer = ctx.createBuffer(1, 1, 22050);
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(ctx.destination);
      source.start(0);
    } catch {
      // Ignore
    }

    if (!this.phrasesPreloaded) {
      this.phrasesPreloaded = true;
      this.preloadUrls(Object.values(PHRASE_URLS));
    }

    return resumePromise;
  }

  private async ensureObjectUrl(url: string): Promise<string | null> {
    const cached = this.objectUrls.get(url);
    if (cached) return cached;

    if (
      typeof fetch !== 'function' ||
      typeof URL === 'undefined' ||
      typeof URL.createObjectURL !== 'function'
    ) {
      return null;
    }

    const inFlight = this.blobLoadingPromises.get(url);
    if (inFlight) return inFlight;

    const promise = (async () => {
      try {
        const res = await fetch(url);
        if (!res.ok) return null;
        const blob = await res.blob();
        const objUrl = URL.createObjectURL(blob);
        this.objectUrls.set(url, objUrl);
        return objUrl;
      } catch {
        return null;
      } finally {
        this.blobLoadingPromises.delete(url);
      }
    })();

    this.blobLoadingPromises.set(url, promise);
    return promise;
  }

  preloadUrls(urls: string[]): void {
    const unique = new Set(urls);
    for (const url of unique) {
      void this.ensureObjectUrl(url);
    }
  }

  preloadBilingualUrls(enUrls: string[]): void {
    const allUrls: string[] = [];
    for (const url of enUrls) {
      allUrls.push(url);
      const zhUrl = deriveZhAudioUrl(url);
      if (zhUrl) {
        allUrls.push(zhUrl);
      }
    }
    this.preloadUrls(allUrls);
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

  stopSpeech(): void {
    this.stopCurrentSpeech();
  }

  private stopCurrentSpeech(): void {
    this.speechGeneration += 1;

    if (this.activeSpeechCancel) {
      this.activeSpeechCancel();
      this.activeSpeechCancel = null;
    }

    if (this.activeSpeechSource) {
      try {
        this.activeSpeechSource.stop();
      } catch {
        // Already stopped
      }
      this.activeSpeechSource = null;
    }

    if (this.sharedAudio) {
      try {
        this.sharedAudio.onended = null;
        this.sharedAudio.onerror = null;
        this.sharedAudio.pause();
      } catch {
        // Ignore
      }
    }

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore
      }
    }
  }

  private playWithSharedAudio(url: string, generation: number): Promise<boolean> {
    if (typeof Audio === 'undefined') {
      return Promise.resolve(false);
    }
    const audio = this.ensureSharedAudio();
    if (!audio || generation !== this.speechGeneration) {
      return Promise.resolve(false);
    }

    // Use in-memory Blob URL when already preloaded so playback starts instantaneously without HTTP stalls.
    // Otherwise use the raw URL synchronously to preserve iPad Safari's user-gesture activation.
    const playbackSrc = this.objectUrls.get(url) ?? url;
    if (playbackSrc === url) {
      void this.ensureObjectUrl(url);
    }

    return new Promise<boolean>((resolve) => {
      let settled = false;
      const finish = (completed: boolean) => {
        if (settled) return;
        settled = true;
        audio.onended = null;
        audio.onerror = null;
        if (this.activeSpeechCancel === cancel) {
          this.activeSpeechCancel = null;
        }
        resolve(completed);
      };

      const cancel = () => finish(false);
      this.activeSpeechCancel = cancel;

      try {
        audio.onended = () => finish(generation === this.speechGeneration);
        audio.onerror = () => finish(false);
        audio.src = playbackSrc;
        const playPromise = audio.play();
        this.sharedAudioUnlocked = true;
        if (playPromise && typeof playPromise.then === 'function') {
          playPromise.catch(() => finish(false));
        }
      } catch {
        finish(false);
      }
    });
  }

  private async playWithAudioBuffer(url: string, generation: number): Promise<boolean> {
    const ctx = this.ensureContext();
    if (!ctx || generation !== this.speechGeneration) return false;

    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        // Ignore
      }
    }

    const buffer = await this.loadBuffer(url);
    if (generation !== this.speechGeneration) return false;
    if (!buffer || ctx.state !== 'running') return false;

    return await new Promise<boolean>((resolve) => {
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(ctx.destination);

      let settled = false;
      const finish = (completed: boolean) => {
        if (settled) return;
        settled = true;
        if (this.activeSpeechSource === source) {
          this.activeSpeechSource = null;
        }
        if (this.activeSpeechCancel === cancel) {
          this.activeSpeechCancel = null;
        }
        resolve(completed);
      };

      const cancel = () => finish(false);
      this.activeSpeechSource = source;
      this.activeSpeechCancel = cancel;
      source.onended = () => finish(generation === this.speechGeneration);

      try {
        source.start(0);
      } catch {
        finish(false);
      }
    });
  }

  private playWithSpeechSynthesis(
    fallbackText: string,
    fallbackLang: string,
    generation: number,
  ): Promise<boolean> {
    if (
      generation !== this.speechGeneration ||
      typeof window === 'undefined' ||
      !('speechSynthesis' in window)
    ) {
      return Promise.resolve(false);
    }

    return new Promise<boolean>((resolve) => {
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(fallbackText);
        utter.lang = fallbackLang;
        utter.rate = 0.9;
        let settled = false;
        const finish = (completed: boolean) => {
          if (settled) return;
          settled = true;
          if (this.activeSpeechCancel === cancel) {
            this.activeSpeechCancel = null;
          }
          resolve(completed);
        };
        const cancel = () => finish(false);
        this.activeSpeechCancel = cancel;
        utter.onend = () => finish(generation === this.speechGeneration);
        utter.onerror = () => finish(false);
        window.speechSynthesis.speak(utter);
      } catch {
        resolve(false);
      }
    });
  }

  private async playSingleClip(
    url: string | null,
    fallbackText: string | undefined,
    fallbackLang: string,
    generation: number,
  ): Promise<boolean> {
    if (generation !== this.speechGeneration) return false;
    ensurePlaybackAudioSession();

    if (url) {
      const htmlOk = await this.playWithSharedAudio(url, generation);
      if (htmlOk || generation !== this.speechGeneration) {
        return htmlOk;
      }

      const bufferOk = await this.playWithAudioBuffer(url, generation);
      if (bufferOk || generation !== this.speechGeneration) {
        return bufferOk;
      }
    }

    if (fallbackText) {
      return await this.playWithSpeechSynthesis(fallbackText, fallbackLang, generation);
    }

    return false;
  }

  private async playBilingualClips(
    enUrl: string,
    enText: string,
    zhText: string,
    resolvedZhUrl: string | null,
    generation: number,
  ): Promise<void> {
    if (resolvedZhUrl) {
      void this.ensureObjectUrl(resolvedZhUrl);
    }

    const enOk = await this.playSingleClip(enUrl, enText, 'en-US', generation);
    if (!enOk || generation !== this.speechGeneration) return;

    await this.playSingleClip(resolvedZhUrl, zhText, 'zh-CN', generation);
  }

  private trackSpeech(run: () => Promise<void>): Promise<void> {
    const task = run();
    this.activeSpeechPromise = task;
    return task;
  }

  playVoiceUrl(url: string, fallbackText?: string): Promise<void> {
    this.stopCurrentSpeech();
    const generation = this.speechGeneration;
    return this.trackSpeech(async () => {
      await this.playSingleClip(url, fallbackText, 'en-US', generation);
    });
  }

  /**
   * Play English word pronunciation immediately followed by its Chinese meaning.
   */
  playBilingualVoice(
    enUrl: string,
    enText: string,
    zhText: string,
    zhUrl?: string | null,
  ): Promise<void> {
    this.stopCurrentSpeech();
    const generation = this.speechGeneration;
    const resolvedZhUrl = zhUrl === undefined ? deriveZhAudioUrl(enUrl) : zhUrl;

    return this.trackSpeech(() =>
      this.playBilingualClips(enUrl, enText, zhText, resolvedZhUrl, generation),
    );
  }

  /**
   * Play a praise/prompt phrase and wait until it finishes before speaking the word in English and Chinese.
   */
  playPhraseThenBilingual(
    key: PhraseKey,
    enUrl: string,
    enText: string,
    zhText: string,
    zhUrl?: string | null,
  ): Promise<void> {
    this.stopCurrentSpeech();
    const generation = this.speechGeneration;
    const resolvedZhUrl = zhUrl === undefined ? deriveZhAudioUrl(enUrl) : zhUrl;

    void this.ensureObjectUrl(enUrl);
    if (resolvedZhUrl) {
      void this.ensureObjectUrl(resolvedZhUrl);
    }

    return this.trackSpeech(async () => {
      const phraseOk = await this.playSingleClip(
        PHRASE_URLS[key],
        PHRASE_TEXTS[key],
        'en-US',
        generation,
      );
      if (!phraseOk || generation !== this.speechGeneration) return;
      await this.playBilingualClips(enUrl, enText, zhText, resolvedZhUrl, generation);
    });
  }

  /**
   * Play a phrase after the current word speech finishes, unless interrupted by a newer tap.
   */
  playPhraseAfterCurrent(key: PhraseKey): Promise<void> {
    const targetGeneration = this.speechGeneration;
    const pending = this.activeSpeechPromise;
    return pending.then(() => {
      if (targetGeneration !== this.speechGeneration) return;
      const nextGeneration = this.speechGeneration;
      return this.trackSpeech(async () => {
        await this.playSingleClip(PHRASE_URLS[key], PHRASE_TEXTS[key], 'en-US', nextGeneration);
      });
    });
  }

  playPhrase(key: PhraseKey): Promise<void> {
    return this.playVoiceUrl(PHRASE_URLS[key], PHRASE_TEXTS[key]);
  }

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

    const notes = [523.25, 659.25, 783.99];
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

    const melody = [523.25, 659.25, 783.99, 1046.5];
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
