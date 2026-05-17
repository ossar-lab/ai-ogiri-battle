"use client";

import { useState } from "react";
import Timer from "./Timer";

interface Props {
  topic: string;
  timeLeft: number;
  totalTime: number;
  hasSubmitted: boolean;
  submittedAnswer: string;
  onSubmit: (answer: string) => void;
}

export default function AnsweringPhase({
  topic,
  timeLeft,
  totalTime,
  hasSubmitted,
  submittedAnswer,
  onSubmit,
}: Props) {
  const [answer, setAnswer] = useState(submittedAnswer);

  return (
    <div className="min-h-screen flex flex-col px-4 py-8">
      <div className="max-w-lg mx-auto w-full flex flex-col gap-6 flex-1">
        {/* ヘッダー */}
        <div className="flex items-center justify-between">
          <span className="text-sm text-white/40 font-medium tracking-wider uppercase">回答フェーズ</span>
          <Timer timeLeft={timeLeft} total={totalTime} />
        </div>

        {/* お題 */}
        <div className="bg-gradient-to-br from-purple-900/60 to-pink-900/40 border border-purple-500/30 rounded-2xl p-6 glow-purple">
          <p className="text-xs text-purple-300 font-medium mb-2 tracking-wider">お題</p>
          <h2 className="text-2xl font-black leading-snug">{topic}</h2>
        </div>

        {/* AI参加者表示 */}
        <div className="flex gap-2">
          {["Claude", "GPT", "Gemini"].map((ai) => (
            <div key={ai} className="flex-1 bg-white/5 rounded-xl px-3 py-2 text-center">
              <p className="text-xs text-white/40">🤖 {ai}</p>
              <p className="text-xs text-green-400 mt-1">回答済み</p>
            </div>
          ))}
        </div>

        {/* 回答入力 */}
        {hasSubmitted ? (
          <div className="flex-1 flex flex-col gap-4">
            <div className="bg-green-900/30 border border-green-500/30 rounded-2xl p-6">
              <p className="text-xs text-green-400 mb-2">✓ 回答済み</p>
              <p className="text-lg font-bold">{submittedAnswer}</p>
            </div>
            <button
              onClick={() => onSubmit("")}
              className="text-white/40 text-sm underline text-center"
            >
              回答を取り消して再入力する
            </button>
            <p className="text-center text-white/40 text-sm">投票フェーズが始まるまでお待ちください</p>
          </div>
        ) : (
          <div className="flex-1 flex flex-col gap-4">
            <div>
              <label className="text-sm text-white/50 mb-2 block">あなたの回答</label>
              <textarea
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="面白い回答を入力..."
                maxLength={100}
                rows={4}
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/30 outline-none focus:border-purple-400 focus:bg-white/15 transition-all resize-none text-lg"
                autoFocus
              />
              <div className="flex justify-end mt-1">
                <span className="text-white/30 text-xs">{answer.length}/100</span>
              </div>
            </div>
            <button
              onClick={() => answer.trim() && onSubmit(answer.trim())}
              disabled={!answer.trim()}
              className="w-full py-4 rounded-xl font-bold text-xl bg-purple-600 hover:bg-purple-500 disabled:bg-white/10 disabled:text-white/30 disabled:cursor-not-allowed transition-all"
            >
              回答する
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
