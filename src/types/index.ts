export type BingoType = "word" | "classic";

export interface CardOptions {
  type: BingoType;
  title: string;
  words: string;
  gridSize: number;
  includeFreeSpace: boolean;
  freeSpaceText: string;
  freeSpaceImageUrl: string;
  backgroundColor: string;
  backgroundImage: string;
  textColor: string;
  numberOfCards: number;
  cardsPerPage: "1" | "2" | "4";
}
