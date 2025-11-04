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
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Printer, RefreshCw, Palette, Image as ImageIcon, Paintbrush } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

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
  const handlePrint = () => {
    window.print();
  };

  return (
    <Card className="w-full h-full shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline">Personalize seu Bingo</CardTitle>
        <CardDescription>
          Crie a cartela de bingo perfeita para qualquer ocasião.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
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
                />
            </div>
            <p className="text-sm text-muted-foreground">O bingo clássico é gerado automaticamente com números de 1 a 75 no formato B-I-N-G-O 5x5.</p>
          </TabsContent>
        </Tabs>

        <Accordion type="single" collapsible className="w-full" defaultValue="item-1">
          <AccordionItem value="item-1">
            <AccordionTrigger className="font-headline text-base">
              <Paintbrush className="mr-2 h-5 w-5"/> Opções da Cartela
            </AccordionTrigger>
            <AccordionContent className="space-y-4 pt-2">
              <div className="flex items-center justify-between rounded-lg border p-3 shadow-sm">
                <div className="space-y-0.5">
                  <Label>Espaço Grátis no Centro</Label>
                  <p className="text-xs text-muted-foreground">Adicionar um espaço grátis no meio da cartela.</p>
                </div>
                <Switch
                  checked={options.includeFreeSpace}
                  onCheckedChange={(checked) => setOptions((prev) => ({ ...prev, includeFreeSpace: checked }))}
                />
              </div>
              {options.includeFreeSpace && (
                <div className="space-y-2">
                  <Label htmlFor="free-space-text">Ícone / Texto do Espaço Grátis</Label>
                  <Input
                    id="free-space-text"
                    value={options.freeSpaceText}
                    onChange={(e) => setOptions((prev) => ({ ...prev, freeSpaceText: e.target.value }))}
                  />
                </div>
              )}
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="item-2">
            <AccordionTrigger className="font-headline text-base">
                <Palette className="mr-2 h-5 w-5" /> Cores e Fundo
            </AccordionTrigger>
            <AccordionContent className="space-y-4 pt-2">
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="bg-color">Cor de Fundo</Label>
                        <Input id="bg-color" type="color" value={options.backgroundColor} onChange={(e) => setOptions(prev => ({...prev, backgroundColor: e.target.value, backgroundImage: ''}))} className="p-1"/>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="text-color">Cor do Texto</Label>
                        <Input id="text-color" type="color" value={options.textColor} onChange={(e) => setOptions(prev => ({...prev, textColor: e.target.value}))} className="p-1"/>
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
                </div>

            </AccordionContent>
          </AccordionItem>

        </Accordion>

        <div className="flex flex-col sm:flex-row gap-2 pt-4">
          <Button onClick={onGenerate} className="w-full">
            <RefreshCw className="mr-2 h-4 w-4" /> Gerar Nova Cartela
          </Button>
          <Button onClick={handlePrint} variant="secondary" className="w-full">
            <Printer className="mr-2 h-4 w-4" /> Imprimir
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default BingoControls;
