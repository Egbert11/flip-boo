import { afterEach, describe, expect, it, vi } from 'vitest';
import { audioEngine, deriveZhAudioUrl } from './audio';

describe('deriveZhAudioUrl', () => {
  it('maps Pre-K and K12 English audio URLs to Chinese counterparts', () => {
    expect(deriveZhAudioUrl('/audio/prek/car.mp3')).toBe('/audio/prek-zh/car.mp3');
    expect(deriveZhAudioUrl('/audio/k12/book.mp3')).toBe('/audio/k12-zh/book.mp3');
    expect(deriveZhAudioUrl('/audio/phrases/great.mp3')).toBeNull();
  });
});

describe('playBilingualVoice & playPhraseThenBilingual', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('plays English then Chinese back-to-back using a single reusable HTMLAudioElement', async () => {
    const createdInstances: MockAudio[] = [];
    const playedSrcs: string[] = [];

    class MockAudio {
      src = '';
      preload = '';
      onended: (() => void) | null = null;
      onerror: (() => void) | null = null;
      constructor() {
        createdInstances.push(this);
      }
      setAttribute = vi.fn();
      pause = vi.fn();
      play = vi.fn(() => {
        playedSrcs.push(this.src);
        queueMicrotask(() => this.onended?.());
        return Promise.resolve();
      });
    }

    vi.stubGlobal('Audio', MockAudio);

    await audioEngine.playBilingualVoice('/audio/prek/car.mp3', 'Car', '小汽车');
    await audioEngine.playPhraseThenBilingual(
      'new_sticker',
      '/audio/prek/dog.mp3',
      'Dog',
      '小狗',
    );

    expect(createdInstances).toHaveLength(1);
    expect(playedSrcs).toEqual([
      '/audio/prek/car.mp3',
      '/audio/prek-zh/car.mp3',
      '/audio/phrases/new_sticker.mp3',
      '/audio/prek/dog.mp3',
      '/audio/prek-zh/dog.mp3',
    ]);
  });

  it('speaks English then Chinese sequentially when audio assets fall back to speechSynthesis', async () => {
    const utterances: Array<{ text: string; lang: string }> = [];
    const speakMock = vi.fn((utter: { text: string; lang: string; onend?: () => void }) => {
      utterances.push({ text: utter.text, lang: utter.lang });
      queueMicrotask(() => utter.onend?.());
    });
    const cancelMock = vi.fn();

    class MockUtterance {
      text: string;
      lang = '';
      rate = 1;
      onend: (() => void) | null = null;
      onerror: (() => void) | null = null;
      constructor(text: string) {
        this.text = text;
      }
    }

    vi.stubGlobal('window', {
      setTimeout: globalThis.setTimeout.bind(globalThis),
      clearTimeout: globalThis.clearTimeout.bind(globalThis),
      speechSynthesis: { speak: speakMock, cancel: cancelMock },
    });
    vi.stubGlobal('SpeechSynthesisUtterance', MockUtterance);

    await audioEngine.playBilingualVoice('/audio/prek/car.mp3', 'Car', '小汽车');

    expect(utterances).toEqual([
      { text: 'Car', lang: 'en-US' },
      { text: '小汽车', lang: 'zh-CN' },
    ]);
  });
});
