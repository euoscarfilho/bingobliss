export type BingoType = "word" | "classic";

export interface CardOptions {
  type: BingoType;
  title: string;
  words: string;
  gridSize: number;
  includeFreeSpace: boolean;
  freeSpaceText: string;
  backgroundColor: string;
  backgroundImage: string;
  textColor: string;
}
