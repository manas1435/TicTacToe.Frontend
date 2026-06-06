export interface Move {
  moveNumber: number;
  player: number;
  row: number;
  column: number;
}

export interface GameState {
  id: string;
  board: (string | null)[];
  currentPlayer: number;
  mode: number;
  status: number;
  winner: number | null;
  winningCells: number[];
  moveHistory: Move[];
}
