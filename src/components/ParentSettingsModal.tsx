import { Lock, RotateCcw, X } from 'lucide-react';
import { useState } from 'react';
import type { AppSettings } from '../lib/storage';

interface ParentSettingsModalProps {
  settings: AppSettings;
  onUpdateSettings: (next: AppSettings) => void;
  onResetProgress: () => void;
  onClose: () => void;
}

export function ParentSettingsModal({
  settings,
  onUpdateSettings,
  onResetProgress,
  onClose,
}: ParentSettingsModalProps) {
  const [unlocked, setUnlocked] = useState(false);
  const [answer, setAnswer] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  const handleGateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (answer.trim() === '5') {
      setUnlocked(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
      <div className="w-full max-w-md rounded-3xl bg-white border-2 border-slate-200 shadow-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-black text-slate-800 flex items-center gap-2">
            <Lock className="w-5 h-5 text-slate-500" />
            家长设置
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭"
            className="w-9 h-9 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!unlocked ? (
          <form onSubmit={handleGateSubmit} className="space-y-4">
            <p className="text-sm font-semibold text-slate-600">
              防止宝宝误触设置：请问 <span className="font-black text-indigo-600">2 + 3 = ?</span>
            </p>
            <div className="flex gap-2">
              <input
                type="number"
                inputMode="numeric"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="输入答案"
                autoFocus
                className="flex-1 rounded-xl border-2 border-slate-300 px-4 py-2.5 text-lg font-bold focus:border-indigo-500 focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-xl bg-indigo-500 text-white px-5 py-2.5 font-extrabold cursor-pointer"
              >
                进入
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-3.5">
            <label className="flex items-center justify-between rounded-2xl bg-slate-50 p-3.5 cursor-pointer">
              <div>
                <div className="font-extrabold text-slate-800">锁定仅幼儿园模式</div>
                <div className="text-xs text-slate-500">隐藏小学/初高中切换，防低龄宝宝误切</div>
              </div>
              <input
                type="checkbox"
                checked={settings.lockPreKMode}
                onChange={(e) =>
                  onUpdateSettings({ ...settings, lockPreKMode: e.target.checked })
                }
                className="w-5 h-5 accent-indigo-500"
              />
            </label>

            <label className="flex items-center justify-between rounded-2xl bg-slate-50 p-3.5 cursor-pointer">
              <div>
                <div className="font-extrabold text-slate-800">开局偷看卡片</div>
                <div className="text-xs text-slate-500">每局开始亮牌 1.5 秒，降低挫败感</div>
              </div>
              <input
                type="checkbox"
                checked={settings.previewAtStart}
                onChange={(e) =>
                  onUpdateSettings({ ...settings, previewAtStart: e.target.checked })
                }
                className="w-5 h-5 accent-indigo-500"
              />
            </label>

            <label className="flex items-center justify-between rounded-2xl bg-slate-50 p-3.5 cursor-pointer">
              <div>
                <div className="font-extrabold text-slate-800">按键与配对音效</div>
                <div className="text-xs text-slate-500">翻牌叮咚声和胜利音乐</div>
              </div>
              <input
                type="checkbox"
                checked={settings.sfxEnabled}
                onChange={(e) =>
                  onUpdateSettings({ ...settings, sfxEnabled: e.target.checked })
                }
                className="w-5 h-5 accent-indigo-500"
              />
            </label>

            <label className="flex items-center justify-between rounded-2xl bg-slate-50 p-3.5 cursor-pointer">
              <div>
                <div className="font-extrabold text-slate-800">英文鼓励语音</div>
                <div className="text-xs text-slate-500">配对成功播报 Great! / Yay!</div>
              </div>
              <input
                type="checkbox"
                checked={settings.voiceFeedbackEnabled}
                onChange={(e) =>
                  onUpdateSettings({ ...settings, voiceFeedbackEnabled: e.target.checked })
                }
                className="w-5 h-5 accent-indigo-500"
              />
            </label>

            <div className="pt-2 border-t border-slate-200">
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="w-full flex items-center justify-center gap-2 rounded-2xl bg-rose-50 text-rose-600 border border-rose-200 py-3 font-extrabold text-sm cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  重置所有星星、贴纸与生词本
                </button>
              ) : (
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="flex-1 rounded-2xl bg-slate-100 text-slate-700 py-3 font-extrabold text-sm cursor-pointer"
                  >
                    取消
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onResetProgress();
                      setConfirmReset(false);
                      onClose();
                    }}
                    className="flex-1 rounded-2xl bg-rose-500 text-white py-3 font-extrabold text-sm cursor-pointer"
                  >
                    确认清空
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
