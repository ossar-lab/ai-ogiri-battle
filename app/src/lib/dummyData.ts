import { Answer, AIModel } from "@/types/game";

export const DUMMY_TOPICS = [
  "もし猫がコンビニでバイトしたら",
  "AIが突然人間の上司になったら",
  "宇宙人が日本のお盆に来たら",
  "サンタクロースが転職活動をしたら",
  "ドラえもんの道具が壊れっぱなしだったら",
];

interface DummyAnswerSet {
  [key: string]: { Claude: string; GPT: string; Gemini: string };
}

export const DUMMY_AI_ANSWERS: DummyAnswerSet = {
  "もし猫がコンビニでバイトしたら": {
    Claude: "レジ打ちはするけど、気が向いた時だけ。混んでても関係ない。",
    GPT: "全商品に肉球スタンプを押す品質管理担当として活躍",
    Gemini: "魚コーナーを担当させたら初日に在庫がゼロになった",
  },
  "AIが突然人間の上司になったら": {
    Claude: "会議を全て5分で終わらせるが、感情的な相談は「エラー」と返す",
    GPT: "残業ゼロを実現したが、飲み会の企画だけは永遠に学習中",
    Gemini: "成果主義を徹底した結果、休憩時間も業務と判定され始める",
  },
  "宇宙人が日本のお盆に来たら": {
    Claude: "先祖の霊と一緒に帰ってきて「乗り合いでスミマセン」と謝る",
    GPT: "お墓参りの線香の煙を「惑星間通信装置」と誤解して報告書を送る",
    Gemini: "精霊馬（きゅうりの馬）を本物の乗り物と思って乗ろうとする",
  },
  "サンタクロースが転職活動をしたら": {
    Claude: "強みの欄に「年間80億件の配達実績」と書いたら物流会社が奪い合いに",
    GPT: "面接で「勤務時間は年1日です」と正直に言って全社に落ちる",
    Gemini: "トナカイ9頭が「チームメンバー」として履歴書に全員記載される",
  },
  "ドラえもんの道具が壊れっぱなしだったら": {
    Claude: "どこでもドアが「どこか」にしか繋がらず、毎回冒険になる",
    GPT: "タケコプターの回転が止まらず、のび太が永遠に着地できない",
    Gemini: "暗記パンを食べたら食べた事実しか覚えられなくなった",
  },
};

export const DEFAULT_AI_ANSWERS: { Claude: string; GPT: string; Gemini: string } = {
  Claude: "（Claudeが一生懸命考えた渾身の一言）",
  GPT: "（GPTが統計的に最も面白いと判断した回答）",
  Gemini: "（Geminiがマルチモーダルで解釈した答え）",
};

export function getAIAnswers(topic: string): Answer[] {
  const answers = DUMMY_AI_ANSWERS[topic] ?? DEFAULT_AI_ANSWERS;
  const models: AIModel[] = ["Claude", "GPT", "Gemini"];

  return models.map((model) => ({
    id: `ai-${model.toLowerCase()}`,
    text: answers[model],
    authorId: `ai-${model.toLowerCase()}`,
    authorName: model,
    isAI: true,
    aiModel: model,
    votes: 0,
  }));
}

export function shuffleAnswers<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}
