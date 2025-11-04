export type BingoType = "word" | "classic";

export interface CardOptions {
  type: BingoType;
  title: string;
  showTitle: boolean;
  words: string;
  gridSize: number;
  includeFreeSpace: boolean;
  freeSpaceText: string;
  freeSpaceImageUrl: string;
  showFreeSpaceText: boolean;
  backgroundColor: string;
  backgroundImage: string;
  backgroundPosition: string;
  textColor: string;
  numberOfCards: number;
  cardsPerPage: "1" | "2" | "4";
  headerHeight: number;
  cardAspectRatio: number;
  backgroundFit: "cover" | "contain" | "fill";
  cellBorderRadius: number;
  cellGap: number;
  showCardBorder: boolean;
  cellBackgroundColor: string;
  cellBorderColor: string;
  cellBorderWidth: number;
}
