"use client";

import { Answer } from "@/types/game";
import Timer from "./Timer";

interface Props {
  topic: string;
  answers: Answer[];
  currentUserId: string;
  votedFor: string | null;
  timeLeft: number;
  totalTime: number;
  onVote: (answerId: string) => void;
}

export default function VotingPhase({
  topic,
  answers,
  currentUserId,
  votedFor,
  timeLeft,
  totalTime,
  onVote,
}: Props) {
  return (
    <div className="min-h-screen flex flex-col px-4 py-8">
      <div className="max-w-lg mx-auto w-full flex flex-col gap-6">
        {/* ヘッダー */}
        <div className="flex items-center justify-between">
          <span className="text-sm text-white/40 font-medium tracking-wider uppercase">投票フェーズ</span>
          <Timer timeLeft={timeLeft} total={totalTime} />
        </div>

        {/* お題 */}
        <div className="bg-white/5 border border-white/10 rounded-xl px-5 py-4">
          <p className="text-xs text-white/40 mb-1">お題</p>
          <p className="font-bold text-lg">{topic}</p>
        </div>

        {/* 指示 */}
        <p className="text-center text-white/60">
          {votedFor ? "✓ 投票しました" : "一番面白いと思う回答に投票してください"}
        </p>

        {/* 回答一覧 */}
        <div className="flex flex-col gap-3">
          {answers.map((answer, i) => {
            const isOwn = answer.authorId === currentUserId;
            const isVoted = votedFor === answer.id;
            const canVote = !isOwn && !votedFor;

            return (
              <button
                key={answer.id}
                onClick={() => canVote && onVote(answer.id)}
                disabled={isOwn || !!votedFor}
                className={`
                  w-full text-left rounded-2xl p-5 border transition-all
                  ${isVoted
                    ? "bg-purple-600/30 border-purple-400 ring-2 ring-purple-400"
                    : isOwn
                    ? "bg-white/5 border-white/10 opacity-50 cursor-default"
                    : canVote
                    ? "bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/30 cursor-pointer"
                    : "bg-white/5 border-white/10 cursor-default"
                  }
                `}
              >
                <div className="flex items-start gap-3">
                  <span className="text-white/30 font-bold text-lg w-6 shrink-0">{i + 1}</span>
                  <div className="flex-1">
                    <p className="text-white font-medium leading-relaxed">{answer.text}</p>
                    {isOwn && (
                      <p className="text-xs text-white/30 mt-2">（自分の回答）</p>
                    )}
                  </div>
                  {isVoted && (
                    <span className="text-purple-400 text-xl shrink-0">✓</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
