"use client";

import { useState } from "react";
import Timer from "./Timer";

interface Props {
  isTopicSetter: boolean;
  prevWinnerName: string;
  submittedTopic: string;
  timeLeft: number;
  totalTime: number;
  onSubmitTopic: (topic: string) => void;
}

export default function WaitingPhase({
  isTopicSetter,
  prevWinnerName,
  submittedTopic,
  timeLeft,
  totalTime,
  onSubmitTopic,
}: Props) {
  const [topic, setTopic] = useState("");
  const isSubmitted = !!submittedTopic;

  if (isTopicSetter) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4">
        <div className="w-full max-w-lg">
          <div className="text-center mb-8">
            <div className="text-5xl mb-3">👑</div>
            <h2 className="text-3xl font-black text-yellow-400">おめでとう！</h2>
            <p className="text-white/60 mt-2">あなたが次のお題を決めます</p>
          </div>

          {isSubmitted ? (
            <div className="bg-green-900/30 border border-green-500/40 rounded-2xl p-8 text-center">
              <p className="text-green-400 font-bold mb-3">✓ お題を設定しました</p>
              <p className="text-xl font-black">「{submittedTopic}」</p>
              <p className="text-white/40 text-sm mt-4">タイマーが終わるとゲームが始まります</p>
            </div>
          ) : (
            <div className="bg-white/5 border border-yellow-400/30 rounded-2xl p-8">
              <label className="block text-sm text-white/50 mb-2">お題を入力してください</label>
              <textarea
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="例：もし猫がコンビニでバイトしたら"
                maxLength={60}
                rows={3}
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/30 outline-none focus:border-yellow-400 focus:bg-white/15 transition-all resize-none text-lg"
                autoFocus
              />
              <div className="flex items-center justify-between mt-1 mb-4">
                <span className="text-white/30 text-xs">{topic.length}/60</span>
              </div>
              <button
                onClick={() => topic.trim() && onSubmitTopic(topic.trim())}
                disabled={!topic.trim()}
                className="w-full py-3 rounded-xl font-bold text-lg bg-yellow-500 hover:bg-yellow-400 text-black disabled:bg-white/10 disabled:text-white/30 disabled:cursor-not-allowed transition-all"
              >
                このお題で決定する
              </button>
            </div>
          )}

          <div className="mt-6 text-center">
            <p className="text-white/40 text-sm mb-2">残り時間</p>
            <Timer timeLeft={timeLeft} total={totalTime} />
            {!isSubmitted && (
              <p className="text-white/30 text-xs mt-2">時間切れの場合はAIがお題を考えます</p>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4">
      <div className="text-center">
        <div className="text-6xl mb-6">⏳</div>
        <h2 className="text-2xl font-bold mb-2">次のお題を準備中...</h2>
        <p className="text-white/50 mb-8">
          <span className="text-yellow-400 font-bold">{prevWinnerName}</span> さんがお題を考えています
        </p>
        <Timer timeLeft={timeLeft} total={totalTime} />
        <div className="mt-8 flex gap-2 justify-center">
          {["Claude", "GPT", "Gemini"].map((ai) => (
            <span key={ai} className="px-3 py-1 bg-white/10 rounded-full text-xs text-white/50">
              🤖 {ai} 待機中
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
