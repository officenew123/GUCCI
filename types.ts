export interface Participant {
  id: string;
  name: string;
}

export interface Winner {
  id: string;
  name: string;
  timestamp: Date;
  aiMessage?: string;
}

export enum GameState {
  IDLE = 'IDLE',
  SPINNING = 'SPINNING',
  WINNER_REVEALED = 'WINNER_REVEALED',
}