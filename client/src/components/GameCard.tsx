import { Card as CardType } from "@/types/game";
import { cn } from "@/lib/utils";

interface GameCardProps {
  card: CardType;
  onClick: () => void;
  disabled: boolean;
}

export const GameCard = ({ card, onClick, disabled }: GameCardProps) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled || card.isMatched}
      className={cn(
        "aspect-square rounded-xl text-2xl sm:text-3xl md:text-4xl font-bold transition-all duration-300 transform",
        "hover:scale-105 active:scale-95",
        "shadow-[var(--shadow-card)]",
        "flex items-center justify-center",
        card.isFlipped || card.isMatched
          ? "bg-card text-card-foreground"
          : "bg-primary/10 text-transparent",
        card.isMatched && "bg-success ring-2 ring-success",
        card.isWrong && "bg-destructive ring-2 ring-destructive animate-pulse",
        disabled && "cursor-not-allowed opacity-50"
      )}
      style={{
        transformStyle: "preserve-3d",
        perspective: "1000px",
      }}
    >
      <div className="flex items-center justify-center h-full w-full">
        {card.isFlipped || card.isMatched ? card.emoji : "?"}
      </div>
    </button>
  );
};
