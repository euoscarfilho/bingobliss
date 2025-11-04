// Helper to shuffle an array in-place using the Fisher-Yates algorithm
const shuffleArray = <T>(array: T[]): T[] => {
  let currentIndex = array.length,
    randomIndex;

  // While there remain elements to shuffle.
  while (currentIndex !== 0) {
    // Pick a remaining element.
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    // And swap it with the current element.
    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex],
      array[currentIndex],
    ];
  }

  return array;
};

// Generates numbers for one column of a classic bingo card
const generateColumn = (start: number, end: number, count: number): number[] => {
  const range = Array.from({ length: end - start + 1 }, (_, i) => start + i);
  shuffleArray(range);
  return range.slice(0, count);
};

// Generates the full data for a 5x5 classic B-I-N-G-O card
export const generateClassicData = (): number[] => {
  const columns = [
    generateColumn(1, 15, 5),  // B
    generateColumn(16, 30, 5), // I
    generateColumn(31, 45, 5), // N
    generateColumn(46, 60, 5), // G
    generateColumn(61, 75, 5), // O
  ];

  const gridData: number[] = [];
  
  // Transpose the columns into a flat array representing the grid row by row
  for (let rowIndex = 0; rowIndex < 5; rowIndex++) {
    for (let colIndex = 0; colIndex < 5; colIndex++) {
      // The center of N column is handled by the component for the free space
      gridData.push(columns[colIndex][rowIndex]);
    }
  }

  return gridData;
};

// Generates data for a word-based bingo card
export const generateWordData = (allWords: string[], count: number): string[] => {
  const shuffled = shuffleArray([...allWords]);
  return shuffled.slice(0, count);
};
