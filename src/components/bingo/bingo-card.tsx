"use client";

import type { CardOptions } from "@/types";
import { cn } from "@/lib/utils";
import Image from 'next/image';

interface BingoCardProps {
  data: (string | number)[];
  options: CardOptions;
}

const BingoCard = ({ data, options }: BingoCardProps) => {
  const {
    type,
    title,
    gridSize,
    includeFreeSpace,
    freeSpaceText,
    freeSpaceImageUrl,
    backgroundColor,
    backgroundImage,
    textColor,
  } = options;

  const classicHeader = ["B", "I", "N", "G", "O"];
  const totalCells = gridSize * gridSize;
  const centerIndex = Math.floor(totalCells / 2);

  const renderCells = () => {
    let content = [];
    let dataIndex = 0;

    for (let i = 0; i < totalCells; i++) {
      if (includeFreeSpace && i === centerIndex) {
        content.push(
          <div
            key="free-space"
            className="flex flex-col items-center justify-center bg-accent/30 rounded-md p-1 aspect-square"
          >
            <span className="text-sm font-bold uppercase text-accent-foreground">FREE</span>
             {freeSpaceImageUrl ? (
                <div className="relative w-full h-full">
                    <Image src={freeSpaceImageUrl} alt="Free space icon" fill className="object-contain" />
                </div>
            ) : (
                <span className="text-3xl md:text-4xl">{freeSpaceText}</span>
            )}
          </div>
        );
      } else {
        content.push(
          <div
            key={`cell-${i}`}
            className="flex items-center justify-center text-center font-bold text-sm md:text-xl break-words p-1 aspect-square border border-foreground/20 rounded-md"
          >
            {data[dataIndex++]}
          </div>
        );
      }
    }
    return content;
  };

  return (
    <div
      className="bg-card shadow-lg rounded-xl p-4 md:p-6 w-full max-w-2xl aspect-square flex flex-col transition-all duration-300"
      style={{
        backgroundColor: backgroundImage ? "transparent" : backgroundColor,
        backgroundImage: backgroundImage ? `url(${backgroundImage})` : "none",
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: textColor,
      }}
    >
      <h2 className="font-headline text-3xl md:text-4xl text-center font-bold mb-4">
        {title}
      </h2>
      <div className="flex-1 grid gap-1.5" style={{ gridTemplateColumns: `repeat(${gridSize}, 1fr)` }}>
        {type === "classic" &&
          classicHeader.map((letter) => (
            <div
              key={letter}
              className="flex items-center justify-center font-headline text-2xl md:text-4xl font-extrabold text-primary"
            >
              {letter}
            </div>
          ))}
        {renderCells()}
      </div>
    </div>
  );
};

export default BingoCard;
