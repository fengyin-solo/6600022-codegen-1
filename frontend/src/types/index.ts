export type BoardState = number[][];

export interface Move {
  row: number;
  col: number;
  player: number; // 1=black, 2=white
  timestamp: number;
}

export interface GameRecord {
  id: string;
  moves: Move[];
  winner: number | null; // 0=draw, 1=black, 2=white, null=ongoing
  createdAt: string;
  duration: number;
}

export interface AIConfig {
  depth: number;
  enabled: boolean;
  playerColor: number; // AI plays as this color
}

export type GameStatus = 'idle' | 'playing' | 'finished' | 'replaying' | 'challenge';

export interface KeyMove {
  row: number;
  col: number;
  player: number;
  label: string;
}

export interface EndgamePuzzle {
  id: string;
  name: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  type: 'win' | 'defend';
  initialBoard: number[][];
  initialPlayer: number;
  playerColor: number;
  keyMoves: KeyMove[];
  hint: string;
}
