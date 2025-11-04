"use client";

import type { CardOptions } from "@/types";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Printer, RefreshCw, Palette, Image as ImageIcon, Paintbrush, FileUp, Copy, Download, Ratio, Rows2, SquareChevronsContract, Grip, DraftingCompass, Square as SquareIcon, Pilcrow } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";
import React from "react";
import { Slider } from "../ui/slider";

interface BingoControlsProps {
  options: CardOptions;
  setOptions: React.Dispatch<React.SetStateAction<CardOptions>>;
  onGenerate: () => void;
}

const BingoControls = ({
  options,
  setOptions,
  onGenerate,
}: BingoControlsProps) => {
  const handleSaveAsPdf = () => {
    window.print();
  };

  const handleDownloadImages = async (format: 'png' | 'jpeg') => {
    const html2canvas = (await import('html2canvas')).default;
    const JSZip = (await import('jszip')).default;

    const printableArea = document.querySelector('.print-area') as HTMLElement;
    if (!printableArea) return;
    
    const cards = printableArea.querySelectorAll('.bingo-card-container');
    
    const zip = new JSZip();
    
    for (let i = 0; i < cards.length; i++) {
        const cardElement = cards[i].querySelector('#bingo-card') as HTMLElement;
        if(cardElement) {
            const canvas = await html2canvas(cardElement, {
                useCORS: true,
                allowTaint: true,
                scale: 2,
                backgroundColor: null,
            });
            const imgData = canvas.toDataURL(`image/${format}`, 1.0);
            const fileName = `bingo_card_${i + 1}.${format}`;
            zip.file(fileName, imgData.split(',')[1], {base64: true});
        }
    }

    zip.generateAsync({type: 'blob'}).then(function(content) {
        const link = document.createElement('a');
        link.href = URL.createObjectURL(content);
        link.download = 'bingo_cards.zip';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    });
  };
  
  const bgImageInputRef = React.useRef<HTMLInputElement>(null);
  const freeSpaceIconInputRef = React.useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, field: 'backgroundImage' | 'freeSpaceImageUrl') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (loadEvent) => {
        setOptions(prev => ({...prev, [field]: loadEvent.target?.result as string}))
      }
      reader.readAsDataURL(file);
    }
  };

  return (
    <Card className="w-full h-full shadow-none border-none rounded-none">
      <CardHeader className="sticky top-0 bg-card/80 backdrop-blur-sm z-10 border-b">
        <CardTitle className="font-headline text-2xl">Personalize seu Bingo</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6 p-4 md:p-6">
        <Tabs
          value={options.type}
          onValueChange={(value) => setOptions((prev) => ({ ...prev, type: value as "word" | "classic" }))}
          className="w-full"
        >
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="word">Palavras</TabsTrigger>
            <TabsTrigger value="classic">Clássico</TabsTrigger>
          </TabsList>
          <TabsContent value="word" className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label htmlFor="title">Título da Cartela</Label>
              <Input
                id="title"
                placeholder="Ex: Chá de Bebê da Maria"
                value={options.title}
                onChange={(e) => setOptions((prev) => ({ ...prev, title: e.target.value }))}
                disabled={!options.showTitle}
              />
            </div>
             <div className="flex items-center justify-between rounded-lg border p-3">
                <div className="space-y-0.5">
                  <Label>Mostrar Título</Label>
                  <p className="text-xs text-muted-foreground">Exibir o título na cartela.</p>
                </div>
                <Switch
                  checked={options.showTitle}
                  onCheckedChange={(checked) => setOptions((prev) => ({ ...prev, showTitle: checked }))}
                />
              </div>
            <div className="space-y-2">
              <Label htmlFor="words">Lista de Palavras (uma por linha)</Label>
              <Textarea
                id="words"
                placeholder="Mamadeira&#10;Fralda&#10;Chupeta..."
                className="h-40"
                value={options.words}
                onChange={(e) => setOptions((prev) => ({ ...prev, words: e.target.value }))}
              />
            </div>
          </TabsContent>
          <TabsContent value="classic" className="pt-4 space-y-4">
            <div className="space-y-2">
                <Label htmlFor="title-classic">Título da Cartela</Label>
                <Input
                    id="title-classic"
                    placeholder="Ex: Bingo de Sábado"
                    value={options.title}
                    onChange={(e) => setOptions((prev) => ({...prev, title: e.target.value}))}
                    disabled={!options.showTitle}
                />
            </div>
            <div className="flex items-center justify-between rounded-lg border p-3">
              <div className="space-y-0.5">
                <Label>Mostrar Título</Label>
                <p className="text-xs text-muted-foreground">Exibir o título na cartela.</p>
              </div>
              <Switch
                checked={options.showTitle}
                onCheckedChange={(checked) => setOptions((prev) => ({ ...prev, showTitle: checked }))}
              />
            </div>
            <p className="text-sm text-muted-foreground">O bingo clássico é gerado automaticamente com números de 1 a 75 no formato B-I-N-G-O 5x5.</p>
          </TabsContent>
        </Tabs>

        <Accordion type="multiple" className="w-full space-y-2" defaultValue={["item-1", "item-2"]}>
          <AccordionItem value="item-1" className="border rounded-lg">
            <AccordionTrigger className="font-headline text-base px-4">
              <DraftingCompass className="mr-2 h-5 w-5"/> Opções da Cartela
            </AccordionTrigger>
            <AccordionContent className="space-y-4 pt-2 px-4">
               <div className="space-y-2">
                <Label htmlFor="grid-size">Tamanho da Cartela</Label>
                <Select
                  value={String(options.gridSize)}
                  onValueChange={(value) => setOptions(prev => ({...prev, gridSize: Number(value)}))}
                  disabled={options.type === 'classic'}
                >
                  <SelectTrigger id="grid-size">
                    <SelectValue placeholder="Selecione o tamanho" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="3">3x3</SelectItem>
                    <SelectItem value="4">4x4</SelectItem>
                    <SelectItem value="5">5x5</SelectItem>
                  </SelectContent>
                </Select>
                 {options.type === 'classic' && <p className="text-xs text-muted-foreground">O formato clássico é sempre 5x5.</p>}
              </div>

              <div className="flex items-center justify-between rounded-lg border p-3">
                <div className="space-y-0.5">
                  <Label>Espaço "FREE"</Label>
                  <p className="text-xs text-muted-foreground">Adicionar um espaço no meio da cartela.</p>
                </div>
                <Switch
                  checked={options.includeFreeSpace}
                  onCheckedChange={(checked) => setOptions((prev) => ({ ...prev, includeFreeSpace: checked }))}
                />
              </div>
              {options.includeFreeSpace && (
                <div className="space-y-4 border-l-2 pl-4 ml-2 border-dashed">
                  <div className="flex items-center justify-between rounded-lg">
                    <div className="space-y-0.5">
                      <Label>Mostrar texto "FREE"</Label>
                    </div>
                    <Switch
                      checked={options.showFreeSpaceText}
                      onCheckedChange={(checked) => setOptions((prev) => ({ ...prev, showFreeSpaceText: checked }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="free-space-text">Ícone / Texto do Espaço</Label>
                    <Input
                      id="free-space-text"
                      value={options.freeSpaceText}
                      onChange={(e) => setOptions((prev) => ({ ...prev, freeSpaceText: e.target.value, freeSpaceImageUrl: "" }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Ícone customizado</Label>
                    <Button variant="outline" className="w-full" onClick={() => freeSpaceIconInputRef.current?.click()}>
                      <FileUp className="mr-2 h-4 w-4"/> Enviar Ícone
                    </Button>
                    <Input type="file" accept="image/*" className="hidden" ref={freeSpaceIconInputRef} onChange={(e) => handleFileUpload(e, 'freeSpaceImageUrl')} />
                  </div>
                </div>
              )}
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="item-2" className="border rounded-lg">
            <AccordionTrigger className="font-headline text-base px-4">
                <Palette className="mr-2 h-5 w-5" /> Cores e Fundo
            </AccordionTrigger>
            <AccordionContent className="space-y-4 pt-2 px-4">
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="bg-color">Cor de Fundo</Label>
                        <Input id="bg-color" type="color" value={options.backgroundColor} onChange={(e) => setOptions(prev => ({...prev, backgroundColor: e.target.value, backgroundImage: ''}))} className="p-1 h-10"/>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="text-color">Cor do Texto</Label>
                        <Input id="text-color" type="color" value={options.textColor} onChange={(e) => setOptions(prev => ({...prev, textColor: e.target.value}))} className="p-1 h-10"/>
                    </div>
                </div>
                <div className="space-y-2">
                  <Label><ImageIcon className="inline mr-2 h-4 w-4"/> Imagens de Fundo</Label>
                  <div className="grid grid-cols-3 gap-2">
                      {PlaceHolderImages.map(image => (
                          <button key={image.id} className="rounded-md overflow-hidden aspect-video focus:ring-2 ring-ring ring-offset-2" onClick={() => setOptions(prev => ({...prev, backgroundImage: image.imageUrl}))}>
                              <Image src={image.imageUrl} alt={image.description} width={100} height={75} className={cn("w-full h-full object-cover transition-transform hover:scale-105", options.backgroundImage === image.imageUrl ? 'border-4 border-primary' : '')} data-ai-hint={image.imageHint} />
                          </button>
                      ))}
                  </div>
                  <Button variant="outline" className="w-full mt-2" onClick={() => bgImageInputRef.current?.click()}>
                    <FileUp className="mr-2 h-4 w-4"/> Enviar Imagem
                  </Button>
                  <Input type="file" accept="image/*" className="hidden" ref={bgImageInputRef} onChange={(e) => handleFileUpload(e, 'backgroundImage')} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="background-fit">Ajuste da Imagem</Label>
                    <Select
                        value={options.backgroundFit}
                        onValueChange={(value) => setOptions(prev => ({...prev, backgroundFit: value as "cover" | "contain" | "fill"}))}
                    >
                        <SelectTrigger id="background-fit">
                        <SelectValue placeholder="Selecione o ajuste" />
                        </SelectTrigger>
                        <SelectContent>
                        <SelectItem value="cover">Cobrir</SelectItem>
                        <SelectItem value="contain">Conter</SelectItem>
                        <SelectItem value="fill">Preencher</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="background-position">Posição da Imagem</Label>
                    <Select
                        value={options.backgroundPosition}
                        onValueChange={(value) => setOptions(prev => ({...prev, backgroundPosition: value as string}))}
                    >
                        <SelectTrigger id="background-position">
                          <SelectValue placeholder="Selecione a posição" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="center">Centro</SelectItem>
                          <SelectItem value="top">Topo</SelectItem>
                          <SelectItem value="bottom">Fundo</SelectItem>
                          <SelectItem value="left">Esquerda</SelectItem>
                          <SelectItem value="right">Direita</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                 <div className="flex items-center justify-between rounded-lg border p-3">
                  <div className="space-y-0.5">
                    <Label>Borda da Cartela</Label>
                  </div>
                  <Switch
                    checked={options.showCardBorder}
                    onCheckedChange={(checked) => setOptions((prev) => ({ ...prev, showCardBorder: checked }))}
                  />
                </div>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-4" className="border rounded-lg">
            <AccordionTrigger className="font-headline text-base px-4">
                <Ratio className="mr-2 h-5 w-5" /> Ajustes de Layout
            </AccordionTrigger>
            <AccordionContent className="space-y-6 pt-2 px-4">
                <div className="space-y-3">
                  <Label htmlFor="header-height">Altura do Cabeçalho ({options.headerHeight}%)</Label>
                  <Slider
                    id="header-height"
                    min={10}
                    max={50}
                    step={1}
                    value={[options.headerHeight]}
                    onValueChange={(value) => setOptions(prev => ({...prev, headerHeight: value[0]}))}
                    disabled={!options.showTitle}
                  />
                </div>
                 <div className="space-y-3">
                  <Label htmlFor="card-aspect-ratio">Proporção da Cartela (Altura)</Label>
                  <Slider
                    id="card-aspect-ratio"
                    min={0.7}
                    max={1.5}
                    step={0.05}
                    value={[options.cardAspectRatio]}
                    onValueChange={(value) => setOptions(prev => ({...prev, cardAspectRatio: value[0]}))}
                  />
                </div>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-5" className="border rounded-lg">
             <AccordionTrigger className="font-headline text-base px-4">
                <SquareIcon className="mr-2 h-5 w-5" /> Ajustes das Células
            </AccordionTrigger>
            <AccordionContent className="space-y-6 pt-2 px-4">
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="cell-bg-color">Cor de Fundo</Label>
                        <Input id="cell-bg-color" type="color" value={options.cellBackgroundColor} onChange={(e) => setOptions(prev => ({...prev, cellBackgroundColor: e.target.value}))} className="p-1 h-10"/>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="cell-border-color">Cor da Borda</Label>
                        <Input id="cell-border-color" type="color" value={options.cellBorderColor} onChange={(e) => setOptions(prev => ({...prev, cellBorderColor: e.target.value}))} className="p-1 h-10"/>
                    </div>
                </div>
                 <div className="space-y-3">
                  <Label>Largura da Borda ({options.cellBorderWidth}px)</Label>
                  <Slider
                    min={0}
                    max={10}
                    step={1}
                    value={[options.cellBorderWidth]}
                    onValueChange={(value) => setOptions(prev => ({...prev, cellBorderWidth: value[0]}))}
                  />
                </div>
                 <div className="space-y-3">
                  <Label>Raio da Borda ({options.cellBorderRadius.toFixed(3)}rem)</Label>
                  <Slider
                    min={0}
                    max={2}
                    step={0.125}
                    value={[options.cellBorderRadius]}
                    onValueChange={(value) => setOptions(prev => ({...prev, cellBorderRadius: value[0]}))}
                  />
                </div>
                 <div className="space-y-3">
                  <Label>Espaçamento ({options.cellGap.toFixed(3)}rem)</Label>
                  <Slider
                    min={0}
                    max={1}
                    step={0.125}
                    value={[options.cellGap]}
                    onValueChange={(value) => setOptions(prev => ({...prev, cellGap: value[0]}))}
                  />
                </div>
            </AccordionContent>
          </AccordionItem>
           <AccordionItem value="item-3" className="border rounded-lg">
            <AccordionTrigger className="font-headline text-base px-4">
                <Copy className="mr-2 h-5 w-5" /> Geração e Exportação
            </AccordionTrigger>
            <AccordionContent className="space-y-4 pt-2 px-4">
                <div className="space-y-2">
                  <Label htmlFor="number-of-cards">Número de Cartelas</Label>
                  <Input
                    id="number-of-cards"
                    type="number"
                    min="1"
                    value={options.numberOfCards}
                    onChange={(e) => setOptions(prev => ({...prev, numberOfCards: Math.max(1, parseInt(e.target.value) || 1)}))}
                  />
                  <p className="text-xs text-muted-foreground">Gere múltiplas cartelas únicas de uma só vez.</p>
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="cards-per-page">Cartelas por Página (PDF)</Label>
                  <Select
                    value={options.cardsPerPage}
                    onValueChange={(value) => setOptions(prev => ({...prev, cardsPerPage: value as "1" | "2" | "4"}))}
                  >
                    <SelectTrigger id="cards-per-page">
                      <SelectValue placeholder="Selecione o layout" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 cartela por folha</SelectItem>
                      <SelectItem value="2">2 cartelas por folha</SelectItem>
                      <SelectItem value="4">4 cartelas por folha</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground">Ajuste o layout para impressão.</p>
                </div>
                 <div className="flex flex-col sm:flex-row gap-2 pt-4">
                  <Button onClick={handleSaveAsPdf} className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                    <Printer className="mr-2 h-4 w-4" /> Salvar em PDF
                  </Button>
                </div>
                <div className="space-y-2">
                  <Label>Baixar como Imagens</Label>
                  <div className="flex flex-col sm:flex-row gap-2">
                     <Button onClick={() => handleDownloadImages('png')} variant="outline" className="w-full">
                        <Download className="mr-2 h-4 w-4" /> PNG (.zip)
                      </Button>
                      <Button onClick={() => handleDownloadImages('jpeg')} variant="outline" className="w-full">
                        <Download className="mr-2 h-4 w-4" /> JPG (.zip)
                      </Button>
                  </div>
                </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        <div className="pt-4">
          <Button onClick={onGenerate} className="w-full" size="lg">
            <RefreshCw className="mr-2 h-4 w-4" /> Gerar Novas Cartelas
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default BingoControls;
