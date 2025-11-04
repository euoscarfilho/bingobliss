"use client";

import { useState, useEffect, useRef } from "react";
import type { CardOptions } from "@/types";
import { generateClassicData, generateWordData } from "@/lib/bingo";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/layout/header";
import BingoCard from "@/components/bingo/bingo-card";
import BingoControls from "@/components/bingo/bingo-controls";
import html2canvas from "html2canvas";

const defaultWords = [
  "Mamadeira", "Fralda", "Chupeta", "Body", "Macacão", "Meias", "Sapatinho", "Babador",
  "Manta", "Carrinho", "Bebê Conforto", "Berço", "Banheira", "Trocador", "Almofada",
  "Naninha", "Brinquedo", "Mordedor", "Livrinho", "Canguru", "Sling", "Amor", "Família",
  "Alegria", "Abraço", "Beijo", "Carinho", "Neném"
].join("\n");


export default function Home() {
  const { toast } = useToast();
  const [cardOptions, setCardOptions] = useState<CardOptions>({
    type: "word",
    title: "Chá de Bebê",
    showTitle: true,
    words: defaultWords,
    gridSize: 5,
    includeFreeSpace: true,
    freeSpaceText: "🍼",
    showFreeSpaceText: true,
    freeSpaceImageUrl: "",
    backgroundColor: "#FFFFFF",
    backgroundImage: "",
    backgroundPosition: "center",
    textColor: "#1a1a2e",
    numberOfCards: 1,
    cardsPerPage: "1",
    headerHeight: 20,
    cardAspectRatio: 1,
    backgroundFit: "cover",
    cellBorderRadius: 0.375,
    cellGap: 0.375,
    showCardBorder: true,
    cellBackgroundColor: '#FFFFFF',
    cellBorderColor: '#cccccc',
    cellBorderWidth: 1,
  });
  
  const [generatedCards, setGeneratedCards] = useState<(string | number)[][]>([]);
  const [isMounted, setIsMounted] = useState(false);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);


  useEffect(() => {
    setIsMounted(true);
    handleGenerateCard();
  }, []);

  useEffect(() => {
    if (isMounted) {
      handleGenerateCard();
    }
  }, [cardOptions.type, cardOptions.gridSize, cardOptions.includeFreeSpace, cardOptions.numberOfCards]);

  const handleGenerateCard = () => {
    const { type, words, gridSize, includeFreeSpace, numberOfCards } = cardOptions;

    const cards = [];
    for (let i = 0; i < numberOfCards; i++) {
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
        cards.push(data);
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
        cards.push(data);
      }
    }
    setGeneratedCards(cards);
  };

  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      @media print {
        body {
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
        }
        #controls-panel, #app-header {
          display: none !important;
        }
        main {
          padding: 0 !important;
          margin: 0 !important;
          display: block !important;
          height: 100vh;
          width: 100vw;
        }
        .print-area {
          display: grid !important;
          gap: 1rem;
          width: 100% !important;
          max-width: 100% !important;
          height: 100% !important;
          padding: 1rem;
          box-sizing: border-box;
          background-color: white !important;
        }
        .bingo-card-container {
          page-break-inside: avoid;
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        @page {
          size: A4;
          margin: 1cm;
        }
      }
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);
  
  useEffect(() => {
    const styleId = 'print-grid-style';
    let style = document.getElementById(styleId) as HTMLStyleElement | null;
    if (!style) {
      style = document.createElement('style');
      style.id = styleId;
      document.head.appendChild(style);
    }
    
    let gridTemplateColumns, gridTemplateRows;
    switch (cardOptions.cardsPerPage) {
      case '2':
        gridTemplateColumns = '1fr';
        gridTemplateRows = '1fr 1fr';
        break;
      case '4':
        gridTemplateColumns = '1fr 1fr';
        gridTemplateRows = '1fr 1fr';
        break;
      case '1':
      default:
        gridTemplateColumns = '1fr';
        gridTemplateRows = '1fr';
        break;
    }
    
    style.innerHTML = `
      @media print {
        .print-area {
          grid-template-columns: ${gridTemplateColumns};
          grid-template-rows: ${gridTemplateRows};
        }
      }
    `;
  }, [cardOptions.cardsPerPage]);
  
  const getCardImage = async (index: number): Promise<string | null> => {
    const cardElement = cardRefs.current[index];
    if (!cardElement) return null;
    
    const canvas = await html2canvas(cardElement, {
        useCORS: true,
        allowTaint: true,
        scale: 2,
        backgroundColor: null,
    });
    return canvas.toDataURL(`image/png`, 1.0);
  };


  if (!isMounted) {
    return null; // Or a loading spinner
  }

  return (
    <div className="flex flex-col h-screen bg-secondary/30">
      <Header />
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-[450px_1fr] gap-0 overflow-hidden">
        <div id="controls-panel" className="lg:col-span-1 overflow-y-auto bg-card border-r">
          <BingoControls
            options={cardOptions}
            setOptions={setCardOptions}
            onGenerate={handleGenerateCard}
            getCardImage={getCardImage}
          />
        </div>
        <div className="lg:col-span-1 flex items-center justify-center h-full relative p-4 lg:p-8 bg-gray-100/50 overflow-hidden">
           <div className="w-full h-full flex items-center justify-center">
            <div className="w-full h-full max-w-full max-h-full flex items-center justify-center">
              {generatedCards.length > 0 && (
                <BingoCard 
                    ref={el => (cardRefs.current[0] = el)}
                    data={generatedCards[0]} 
                    options={cardOptions} />
              )}
            </div>
          </div>
          {/* This area is for rendering cards for export, it will be hidden */}
          <div className="absolute top-0 left-0" style={{ zIndex: -1, opacity: 0, pointerEvents: 'none' }}>
            <div className="bg-white">
                {generatedCards.slice(1).map((cardData, index) => (
                  <div key={index+1} style={{width: '600px', padding: '20px'}}>
                     <BingoCard 
                        ref={el => (cardRefs.current[index+1] = el)}
                        data={cardData} 
                        options={cardOptions} />
                  </div>
                ))}
            </div>
          </div>
          {/* For printing we render all cards, but hide them from view */}
          <div className="hidden print:block">
             <div className="print-area">
                {generatedCards.map((cardData, index) => (
                  <div key={index} className="bingo-card-container">
                    <BingoCard data={cardData} options={cardOptions} />
                  </div>
                ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
