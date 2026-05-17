"use client";

import { useState } from "react";

interface Props {
  onSubmit: (nickname: string) => void;
}

export default function NicknamePhase({ onSubmit }: Props) {
  const [value, setValue] = useState("");

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-black mb-3 bg-gradient-to-r from-purple-400 via-pink-400 to-yellow-400 bg-clip-text text-transparent">
          AI大喜利バトル
        </h1>
        <p className="text-white/60 text-lg">AIに笑いで勝てるか？</p>
      </div>

      <div className="w-full max-w-sm bg-white/5 border border-white/10 rounded-2xl p-8 glow-purple">
        <h2 className="text-xl font-bold mb-6 text-center">ニックネームを入力</h2>
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && value.trim() && onSubmit(value.trim())}
          placeholder="例：おもしろ太郎"
          maxLength={20}
          className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/30 outline-none focus:border-purple-400 focus:bg-white/15 transition-all text-center text-lg"
          autoFocus
        />
        <button
          onClick={() => value.trim() && onSubmit(value.trim())}
          disabled={!value.trim()}
          className="w-full mt-4 py-3 rounded-xl font-bold text-lg bg-purple-600 hover:bg-purple-500 disabled:bg-white/10 disabled:text-white/30 disabled:cursor-not-allowed transition-all"
        >
          参加する
        </button>
      </div>

      <div className="mt-8 text-white/40 text-sm text-center">
        <p>アカウント登録不要・いつでも参加できます</p>
      </div>
    </div>
  );
}
