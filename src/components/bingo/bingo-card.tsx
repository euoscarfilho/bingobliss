"use client";

import type { CardOptions } from "@/types";
import { cn } from "@/lib/utils";
import Image from 'next/image';
import React from "react";

interface BingoCardProps {
  data: (string | number)[];
  options: CardOptions;
}

const BingoCard = React.forwardRef<HTMLDivElement, BingoCardProps>(({ data, options }, ref) => {
  const {
    type,
    title,
    showTitle,
    gridSize,
    includeFreeSpace,
    freeSpaceText,
    freeSpaceImageUrl,
    showFreeSpaceText,
    backgroundColor,
    backgroundImage,
    backgroundPosition,
    textColor,
    headerHeight,
    cardAspectRatio,
    backgroundFit,
    cellBorderRadius,
    cellGap,
    showCardBorder,
    cellBackgroundColor,
    cellBorderColor,
    cellBorderWidth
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
            className="flex flex-col items-center justify-center p-1"
            style={{ 
              borderRadius: `${cellBorderRadius}rem`,
              backgroundColor: cellBackgroundColor,
              border: `${cellBorderWidth}px solid ${cellBorderColor}`,
              aspectRatio: '1 / 1'
            }}
          >
            {showFreeSpaceText && <span className="text-xs font-bold uppercase text-accent-foreground">FREE</span>}
             {freeSpaceImageUrl ? (
                <div className="relative w-full h-full flex-1">
                    <Image src={freeSpaceImageUrl} alt="Free space icon" fill className="object-contain" />
                </div>
            ) : (
                <span className="text-3xl md:text-4xl flex-1 flex items-center justify-center">{freeSpaceText}</span>
            )}
          </div>
        );
      } else {
        content.push(
          <div
            key={`cell-${i}`}
            className="flex items-center justify-center text-center font-bold text-sm md:text-base break-words p-1"
            style={{ 
              borderRadius: `${cellBorderRadius}rem`,
              backgroundColor: cellBackgroundColor,
              border: `${cellBorderWidth}px solid ${cellBorderColor}`,
              aspectRatio: '1 / 1'
            }}
          >
            {data[dataIndex++]}
          </div>
        );
      }
    }
    return content;
  };
  
  const cardBodyHeight = showTitle ? 100 - headerHeight : 100;

  return (
    <div
      ref={ref}
      id="bingo-card"
      className={cn(
        "flex flex-col transition-all duration-300 overflow-hidden w-full h-full max-w-full max-h-full",
        showCardBorder && "shadow-lg border rounded-xl"
      )}
      style={{
        backgroundColor: backgroundImage ? "transparent" : backgroundColor,
        backgroundImage: backgroundImage ? `url(${backgroundImage})` : "none",
        backgroundSize: backgroundFit,
        backgroundPosition: backgroundPosition,
        backgroundRepeat: 'no-repeat',
        color: textColor,
        aspectRatio: `${cardAspectRatio}`,
        padding: `${cellGap}rem`
      }}
    >
      {showTitle && <div style={{ height: `${headerHeight}%` }} className="flex items-center justify-center px-4">
        <h2 className="font-headline text-3xl md:text-4xl text-center font-bold leading-tight">
          {title}
        </h2>
      </div>}
      
      {!showTitle && headerHeight > 0 && <div style={{ height: `${headerHeight}%` }}></div>}

      <div className="flex-1 grid" style={{ gridTemplateColumns: `repeat(${gridSize}, 1fr)`, gap: `${cellGap}rem`, height: `${cardBodyHeight}%`}}>
        {type === "classic" && gridSize === 5 &&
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
});

BingoCard.displayName = "BingoCard";

export default BingoCard;
