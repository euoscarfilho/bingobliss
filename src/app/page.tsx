"use client";

import { useState, useEffect } from "react";
import type { BingoType, CardOptions } from "@/types";
import { generateClassicData, generateWordData } from "@/lib/bingo";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/layout/header";
import BingoCard from "@/components/bingo/bingo-card";
import BingoControls from "@/components/bingo/bingo-controls";

const defaultWords = [
  "Mamadeira", "Fralda", "Chupeta", "Body", "Macacão", "Meias", "Sapatinho", "Babador",
  "Manta", "Carrinho", "Bebê Conforto", "Berço", "Banheira", "Trocador", "Almofada",
  "Naninha", "Brinquedo", "Mordedor", "Livrinho", "Canguru", "Sling", "Amor", "Família",
  "Alegria", "Abraço", "Beijo", "Carinho", "Nenem"
].join("\n");


export default function Home() {
  const { toast } = useToast();
  const [cardOptions, setCardOptions] = useState<CardOptions>({
    type: "word",
    title: "Chá de Bebê",
    words: defaultWords,
    gridSize: 5,
    includeFreeSpace: true,
    freeSpaceText: "🍼",
    backgroundColor: "#F5F5FF",
    backgroundImage: "",
    textColor: "#1a1a2e",
  });
  
  const [cardData, setCardData] = useState<(string | number)[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    handleGenerateCard();
  }, []);

  useEffect(() => {
    if (isMounted) {
      handleGenerateCard();
    }
  }, [cardOptions.type, cardOptions.gridSize, cardOptions.includeFreeSpace]);

  const handleGenerateCard = () => {
    const { type, words, gridSize, includeFreeSpace } = cardOptions;

    if (type === "word") {
      const wordList = words.split("\n").filter((w) => w.trim() !== "");
      const requiredWords = gridSize * gridSize - (includeFreeSpace ? 1 : 0);
      if (wordList.length < requiredWords) {
        toast({
          title: "Atenção",
          description: `São necessárias pelo menos ${requiredWords} palavras. Você forneceu ${wordList.length}.`,
          variant: "destructive",
        });
        return;
      }
      const data = generateWordData(wordList, requiredWords);
      setCardData(data);
    } else {
      if (gridSize !== 5) {
        toast({
          title: "Atenção",
          description: "O bingo clássico está disponível apenas no formato 5x5.",
          variant: "destructive",
        });
        setCardOptions(prev => ({...prev, gridSize: 5}));
        return;
      }
      const data = generateClassicData();
      setCardData(data);
    }
  };

  if (!isMounted) {
    return null; // Or a loading spinner
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-8 p-4 md:p-8">
        <div id="controls-panel" className="lg:col-span-1">
          <BingoControls
            options={cardOptions}
            setOptions={setCardOptions}
            onGenerate={handleGenerateCard}
          />
        </div>
        <div id="bingo-card-print-area" className="lg:col-span-2 flex items-center justify-center">
          <BingoCard data={cardData} options={cardOptions} />
        </div>
      </main>
    </div>
  );
}
