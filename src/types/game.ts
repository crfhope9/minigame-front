export interface Phase {
  id: number;
  title: string;
  description: string;
  token: string;
  tokenName: string;
  message: string;
}

export interface GameProgress {
  completedPhases: number[];
  tokens: string[];
}