const PHRASE_URLS = {
  great: '/audio/phrases/great.mp3',
  awesome: '/audio/phrases/awesome.mp3',
  yay: '/audio/phrases/yay.mp3',
  oops: '/audio/phrases/oops.mp3',
  new_sticker: '/audio/phrases/new_sticker.mp3',
  lets_play: '/audio/phrases/lets_play.mp3',
} as const;

export type PhraseKey = keyof typeof PHRASE_URLS;

const BILINGUAL_GAP_MS = 200;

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
  private activeSpeechSource: AudioBufferSourceNode | null = null;
  private activeSpeechCancel: (() => void) | null = null;
  private activeHtmlAudio: HTMLAudioElement | null = null;
  private speechGeneration = 0;
  private phrasesPreloaded = false;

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
  }

  preloadUrls(urls: string[]): void {
    for (const url of urls) {
      void this.loadBuffer(url);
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
    if (this.activeHtmlAudio) {
      try {
        this.activeHtmlAudio.pause();
        this.activeHtmlAudio.currentTime = 0;
      } catch {
        // Ignore
      }
      this.activeHtmlAudio = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore
      }
    }
  }

  private async playSingleClip(
    url: string | null,
    fallbackText: string | undefined,
    fallbackLang: string,
    generation: number,
  ): Promise<boolean> {
    if (generation !== this.speechGeneration) return false;

    const ctx = this.ensureContext();
    if (url && ctx) {
      if (ctx.state === 'suspended') {
        try {
          await ctx.resume();
        } catch {
          // Ignore
        }
      }

      const buffer = await this.loadBuffer(url);
      if (generation !== this.speechGeneration) return false;

      if (buffer && ctx.state === 'running') {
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
    }

    if (url) {
      const htmlPlayed = await new Promise<boolean>((resolve) => {
        if (generation !== this.speechGeneration) {
          resolve(false);
          return;
        }
        try {
          const audio = new Audio(url);
          let settled = false;
          const finish = (completed: boolean) => {
            if (settled) return;
            settled = true;
            audio.onended = null;
            audio.onerror = null;
            if (this.activeHtmlAudio === audio) {
              this.activeHtmlAudio = null;
            }
            if (this.activeSpeechCancel === cancel) {
              this.activeSpeechCancel = null;
            }
            resolve(completed);
          };
          const cancel = () => finish(false);
          this.activeHtmlAudio = audio;
          this.activeSpeechCancel = cancel;
          audio.onended = () => finish(generation === this.speechGeneration);
          audio.onerror = () => finish(false);
          void audio.play().catch(() => finish(false));
        } catch {
          resolve(false);
        }
      });
      if (htmlPlayed || generation !== this.speechGeneration) {
        return htmlPlayed;
      }
    }

    if (fallbackText && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      return await new Promise<boolean>((resolve) => {
        if (generation !== this.speechGeneration) {
          resolve(false);
          return;
        }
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

    return false;
  }

  private async waitInterruptible(ms: number, generation: number): Promise<boolean> {
    if (generation !== this.speechGeneration) return false;
    return await new Promise<boolean>((resolve) => {
      let settled = false;
      let timerId = 0;
      const finish = (completed: boolean) => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timerId);
        if (this.activeSpeechCancel === cancel) {
          this.activeSpeechCancel = null;
        }
        resolve(completed);
      };
      const cancel = () => finish(false);
      this.activeSpeechCancel = cancel;
      timerId = window.setTimeout(() => finish(generation === this.speechGeneration), ms);
    });
  }

  async playVoiceUrl(url: string, fallbackText?: string): Promise<void> {
    this.stopCurrentSpeech();
    const generation = this.speechGeneration;
    await this.playSingleClip(url, fallbackText, 'en-US', generation);
  }

  /**
   * Play English word pronunciation followed by its Chinese meaning after a short pause.
   */
  async playBilingualVoice(
    enUrl: string,
    enText: string,
    zhText: string,
    zhUrl?: string | null,
  ): Promise<void> {
    this.stopCurrentSpeech();
    const generation = this.speechGeneration;
    const resolvedZhUrl = zhUrl === undefined ? deriveZhAudioUrl(enUrl) : zhUrl;

    if (resolvedZhUrl) {
      void this.loadBuffer(resolvedZhUrl);
    }

    const enOk = await this.playSingleClip(enUrl, enText, 'en-US', generation);
    if (!enOk || generation !== this.speechGeneration) return;

    const gapOk = await this.waitInterruptible(BILINGUAL_GAP_MS, generation);
    if (!gapOk || generation !== this.speechGeneration) return;

    await this.playSingleClip(resolvedZhUrl, zhText, 'zh-CN', generation);
  }

  async playPhrase(key: PhraseKey): Promise<void> {
    await this.playVoiceUrl(PHRASE_URLS[key]);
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
