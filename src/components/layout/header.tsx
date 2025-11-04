import { Sparkles } from "lucide-react";

const Header = () => {
  return (
    <header id="app-header" className="p-4 border-b bg-secondary/50">
      <div className="container mx-auto flex items-center justify-center">
        <Sparkles className="h-8 w-8 text-accent mr-3" />
        <h1 className="text-3xl font-bold font-headline text-center">
          BingoBliss
        </h1>
      </div>
    </header>
  );
};

export default Header;
