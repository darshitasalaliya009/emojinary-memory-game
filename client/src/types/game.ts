export type Difficulty = "easy" | "medium" | "hard";

export interface Card {
  id: number;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
  isWrong: boolean;
}

export interface GameConfig {
  gridSize: number;
  lives: number;
  memorizeTime: number;
  emojis: string[];
}

export const DIFFICULTY_CONFIG: Record<Difficulty, GameConfig> = {
  easy: {
    gridSize: 4,
    lives: 8,
    memorizeTime: 10,
    emojis: ["🥺", "😂", "😭", "😫", "😁", "🥱", "🤯", "😴"],
  },
  medium: {
    gridSize: 6,
    lives: 12,
    memorizeTime: 15,
    emojis: [
      "🥺", "😂", "😭", "😫", "😁", "🥱", "🤯", "😴",
      "😍", "🤔", "😎", "🥳", "😤", "🤗", "😱", "🤩", "😇", "🙄"
    ],
  },
  hard: {
    gridSize: 8,
    lives: 20,
    memorizeTime: 20,
    emojis: [
      "🥺", "😂", "😭", "😫", "😁", "🥱", "🤯", "😴",
      "😍", "🤔", "😎", "🥳", "😤", "🤗", "😱", "🤩",
      "😇", "🙄", "🤪", "😋", "😌", "😏", "🥰", "🤓",
      "😈", "👻", "💀", "🤡", "👽", "🤖", "🎃", "😺"
    ],
  },
};
