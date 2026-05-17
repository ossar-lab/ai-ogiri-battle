export type Phase = "nickname" | "waiting" | "answering" | "voting" | "result";

export type AIModel = "Claude" | "GPT" | "Gemini";

export interface Answer {
  id: string;
  text: string;
  authorId: string;
  authorName: string;
  isAI: boolean;
  aiModel?: AIModel;
  votes: number;
}

export interface GameState {
  phase: Phase;
  topic: string;
  answers: Answer[];
  currentUserId: string;
  nickname: string;
  userAnswer: string;
  userVotedFor: string | null;
  isTopicSetter: boolean;
  timeLeft: number;
  prevWinnerName: string;
}
