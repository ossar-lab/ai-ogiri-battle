"use client";

import { Answer } from "@/types/game";
import Timer from "./Timer";

interface Props {
  topic: string;
  answers: Answer[];
  currentUserId: string;
  timeLeft: number;
  totalTime: number;
  onNextRound: () => void;
}

const AI_COLORS: Record<string, string> = {
  Claude: "from-orange-500 to-amber-500",
  GPT: "from-green-500 to-emerald-500",
  Gemini: "from-blue-500 to-cyan-500",
};

const RANK_MEDALS = ["🥇", "🥈", "🥉"];

export default function ResultPhase({
  topic,
  answers,
  currentUserId,
  timeLeft,
  totalTime,
  onNextRound,
}: Props) {
  const sorted = [...answers].sort((a, b) => b.votes - a.votes);
  const winner = sorted[0];
  const isWinner = winner?.authorId === currentUserId;

  return (
    <div className="min-h-screen flex flex-col px-4 py-8">
      <div className="max-w-lg mx-auto w-full flex flex-col gap-6">
        {/* ヘッダー */}
        <div className="flex items-center justify-between">
          <span className="text-sm text-white/40 font-medium tracking-wider uppercase">結果発表</span>
          <Timer timeLeft={timeLeft} total={totalTime} />
        </div>

        {/* お題 */}
        <div className="bg-white/5 border border-white/10 rounded-xl px-5 py-4">
          <p className="text-xs text-white/40 mb-1">お題</p>
          <p className="font-bold text-lg">{topic}</p>
        </div>

        {/* 優勝者 */}
        {winner && (
          <div className="bg-gradient-to-br from-yellow-900/50 to-orange-900/30 border border-yellow-400/40 rounded-2xl p-6 text-center">
            <div className="text-4xl mb-2">👑</div>
            <p className="text-yellow-400 font-bold text-lg mb-1">優勝</p>
            <p className="text-white/60 text-sm mb-3">
              {winner.isAI ? `🤖 ${winner.aiModel}` : winner.authorName}
              {isWinner && " (あなた)"}
            </p>
            <p className="text-xl font-bold leading-relaxed">「{winner.text}」</p>
            <p className="text-yellow-400 mt-3 text-lg font-bold">{winner.votes}票</p>
            {isWinner && (
              <div className="mt-4 bg-yellow-400/20 rounded-xl px-4 py-2">
                <p className="text-yellow-300 text-sm font-bold">🎉 次のお題を決める権利を獲得！</p>
              </div>
            )}
          </div>
        )}

        {/* 全ランキング */}
        <div className="flex flex-col gap-3">
          {sorted.map((answer, i) => {
            const isCurrentUser = answer.authorId === currentUserId;
            return (
              <div
                key={answer.id}
                className={`rounded-2xl p-4 border ${
                  i === 0
                    ? "bg-yellow-900/20 border-yellow-400/20"
                    : "bg-white/5 border-white/10"
                }`}
              >
                <div className="flex items-start gap-3">
                  <span className="text-2xl shrink-0">{RANK_MEDALS[i] ?? `${i + 1}`}</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium leading-relaxed">{answer.text}</p>
                    <div className="flex items-center gap-2 mt-2">
                      {answer.isAI ? (
                        <span
                          className={`text-xs font-bold px-2 py-0.5 rounded-full bg-gradient-to-r ${
                            AI_COLORS[answer.aiModel!] ?? "from-gray-500 to-gray-400"
                          } text-white`}
                        >
                          🤖 {answer.aiModel}
                        </span>
                      ) : (
                        <span className="text-xs text-white/50">
                          👤 {answer.authorName}
                          {isCurrentUser && " (あなた)"}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-bold text-lg">{answer.votes}</p>
                    <p className="text-xs text-white/40">票</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 次のラウンドへ */}
        <div className="text-center">
          <p className="text-white/40 text-sm mb-4">次のラウンドまでしばらくお待ちください</p>
          <button
            onClick={onNextRound}
            className="px-8 py-3 rounded-xl font-bold bg-white/10 hover:bg-white/20 transition-all text-white/70"
          >
            デモ：次のラウンドへ →
          </button>
        </div>
      </div>
    </div>
  );
}
