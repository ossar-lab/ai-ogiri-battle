"use client";

import { useEffect, useRef, useState } from "react";
import { GameState, Answer } from "@/types/game";
import { getAIAnswers, shuffleAnswers, DUMMY_TOPICS } from "@/lib/dummyData";
import NicknamePhase from "@/components/NicknamePhase";
import WaitingPhase from "@/components/WaitingPhase";
import AnsweringPhase from "@/components/AnsweringPhase";
import VotingPhase from "@/components/VotingPhase";
import ResultPhase from "@/components/ResultPhase";

const PHASE_TIMES = {
  waiting: 120,
  answering: 300,
  voting: 180,
  result: 30,
};

const INITIAL_STATE: GameState = {
  phase: "nickname",
  topic: "",
  answers: [],
  currentUserId: `user-${Math.random().toString(36).slice(2, 8)}`,
  nickname: "",
  userAnswer: "",
  userVotedFor: null,
  isTopicSetter: false,
  timeLeft: PHASE_TIMES.waiting,
  prevWinnerName: "前回の優勝者",
};

export default function Home() {
  const [game, setGame] = useState<GameState>(INITIAL_STATE);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const pendingTopicRef = useRef<string>("");
  const [shuffledAnswers, setShuffledAnswers] = useState<Answer[]>([]);

  const clearTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
  };

  const startTimer = (duration: number, onExpire: () => void) => {
    clearTimer();
    setGame((g) => ({ ...g, timeLeft: duration }));
    timerRef.current = setInterval(() => {
      setGame((g) => {
        if (g.timeLeft <= 1) {
          clearTimer();
          onExpire();
          return g;
        }
        return { ...g, timeLeft: g.timeLeft - 1 };
      });
    }, 1000);
  };

  const startAnsweringPhase = (topic: string) => {
    const aiAnswers = getAIAnswers(topic);
    setGame((g) => ({
      ...g,
      phase: "answering",
      topic,
      answers: aiAnswers,
      userAnswer: "",
      userVotedFor: null,
      timeLeft: PHASE_TIMES.answering,
    }));
    startTimer(PHASE_TIMES.answering, () => startVotingPhase());
  };

  const startVotingPhase = () => {
    setGame((g) => {
      const userAnswer: Answer | null = g.userAnswer
        ? {
            id: g.currentUserId,
            text: g.userAnswer,
            authorId: g.currentUserId,
            authorName: g.nickname,
            isAI: false,
            votes: 0,
          }
        : null;
      const allAnswers = userAnswer ? [...g.answers, userAnswer] : g.answers;
      const shuffled = shuffleAnswers(allAnswers);
      setShuffledAnswers(shuffled);
      return { ...g, phase: "voting", answers: allAnswers, timeLeft: PHASE_TIMES.voting };
    });
    startTimer(PHASE_TIMES.voting, () => startResultPhase());
  };

  const startResultPhase = () => {
    setGame((g) => {
      const withVotes = g.answers.map((a) => ({
        ...a,
        votes: a.isAI ? Math.floor(Math.random() * 4) : a.votes,
      }));
      if (g.userVotedFor) {
        const idx = withVotes.findIndex((a) => a.id === g.userVotedFor);
        if (idx >= 0) withVotes[idx].votes += 1;
      }
      const sorted = [...withVotes].sort((a, b) => b.votes - a.votes);
      const winner = sorted[0];
      return {
        ...g,
        phase: "result",
        answers: withVotes,
        prevWinnerName: winner.isAI ? winner.aiModel! : winner.authorName,
        isTopicSetter: winner.authorId === g.currentUserId,
        timeLeft: PHASE_TIMES.result,
      };
    });
    startTimer(PHASE_TIMES.result, () => startWaitingPhase());
  };

  const startWaitingPhase = () => {
    pendingTopicRef.current = "";
    setGame((g) => ({
      ...g,
      phase: "waiting",
      timeLeft: PHASE_TIMES.waiting,
    }));
    startTimer(PHASE_TIMES.waiting, () => {
      const topic =
        pendingTopicRef.current ||
        DUMMY_TOPICS[Math.floor(Math.random() * DUMMY_TOPICS.length)];
      startAnsweringPhase(topic);
    });
  };

  useEffect(() => () => clearTimer(), []);

  const handleNickname = (nickname: string) => {
    pendingTopicRef.current = "";
    setGame((g) => ({ ...g, nickname, phase: "waiting", isTopicSetter: true, prevWinnerName: nickname }));
    startTimer(PHASE_TIMES.waiting, () => {
      const topic = pendingTopicRef.current || DUMMY_TOPICS[0];
      startAnsweringPhase(topic);
    });
  };

  const handleTopicSubmit = (topic: string) => {
    pendingTopicRef.current = topic;
    setGame((g) => ({ ...g, topic }));
  };

  const handleAnswerSubmit = (answer: string) => {
    setGame((g) => ({ ...g, userAnswer: answer }));
  };

  const handleVote = (answerId: string) => {
    setGame((g) => ({ ...g, userVotedFor: answerId }));
  };

  const handleNextRound = () => {
    clearTimer();
    startWaitingPhase();
  };

  const displayAnswers =
    game.phase === "voting" ? shuffledAnswers : game.answers;

  return (
    <main>
      {/* フェーズインジケーター（参加後に表示） */}
      {game.phase !== "nickname" && (
        <div className="fixed top-0 left-0 right-0 z-50 bg-black/40 backdrop-blur-sm border-b border-white/10">
          <div className="max-w-lg mx-auto px-4 py-2 flex items-center justify-between">
            <span className="text-sm font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              AI大喜利バトル
            </span>
            <div className="flex gap-1">
              {(["waiting", "answering", "voting", "result"] as const).map((p) => (
                <span
                  key={p}
                  className={`text-xs px-2 py-0.5 rounded-full transition-all ${
                    game.phase === p
                      ? "bg-purple-600 text-white font-bold"
                      : "bg-white/10 text-white/30"
                  }`}
                >
                  {p === "waiting" ? "待機" : p === "answering" ? "回答" : p === "voting" ? "投票" : "結果"}
                </span>
              ))}
            </div>
            <span className="text-xs text-white/40">{game.nickname}</span>
          </div>
        </div>
      )}

      <div className={game.phase !== "nickname" ? "pt-12" : ""}>
        {game.phase === "nickname" && (
          <NicknamePhase onSubmit={handleNickname} />
        )}
        {game.phase === "waiting" && (
          <WaitingPhase
            isTopicSetter={game.isTopicSetter}
            prevWinnerName={game.prevWinnerName}
            submittedTopic={game.topic}
            timeLeft={game.timeLeft}
            totalTime={PHASE_TIMES.waiting}
            onSubmitTopic={handleTopicSubmit}
          />
        )}
        {game.phase === "answering" && (
          <AnsweringPhase
            topic={game.topic}
            timeLeft={game.timeLeft}
            totalTime={PHASE_TIMES.answering}
            hasSubmitted={!!game.userAnswer}
            submittedAnswer={game.userAnswer}
            onSubmit={handleAnswerSubmit}
          />
        )}
        {game.phase === "voting" && (
          <VotingPhase
            topic={game.topic}
            answers={displayAnswers}
            currentUserId={game.currentUserId}
            votedFor={game.userVotedFor}
            timeLeft={game.timeLeft}
            totalTime={PHASE_TIMES.voting}
            onVote={handleVote}
          />
        )}
        {game.phase === "result" && (
          <ResultPhase
            topic={game.topic}
            answers={game.answers}
            currentUserId={game.currentUserId}
            timeLeft={game.timeLeft}
            totalTime={PHASE_TIMES.result}
            onNextRound={handleNextRound}
          />
        )}
      </div>
    </main>
  );
}
