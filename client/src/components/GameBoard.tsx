import { Difficulty } from "@/types/game";
import { useGameLogic } from "@/hooks/useGameLogic";
import { GameCard } from "./GameCard";
import { Button } from "./ui/button";
import { Heart, Trophy, Clock, RotateCcw, Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

interface GameBoardProps {
  difficulty: Difficulty;
  userId: string | null;
  onBackToMenu: () => void;
}

export const GameBoard = ({ difficulty, userId, onBackToMenu }: GameBoardProps) => {
  const { cards, lives, gameState, timeElapsed, handleCardClick, resetGame, score, isPaused, togglePause, resumeGame } = 
    useGameLogic(difficulty, userId);

  const gridSize = difficulty === "easy" ? 4 : difficulty === "medium" ? 6 : 8;

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/20 via-background to-secondary/20 p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6">
        <div className="flex flex-wrap gap-3 sm:gap-4 items-center justify-between bg-card rounded-xl p-3 sm:p-4 shadow-[var(--shadow-card)]">
          <div className="flex items-center gap-2 text-sm sm:text-base md:text-lg font-semibold">
            <Heart className="h-4 w-4 sm:h-5 sm:w-5 text-destructive flex-shrink-0" />
            <span>Lives: {lives}</span>
          </div>
          <div className="flex items-center gap-2 text-sm sm:text-base md:text-lg font-semibold">
            <Clock className="h-4 w-4 sm:h-5 sm:w-5 text-secondary flex-shrink-0" />
            <span>{Math.floor(timeElapsed / 60)}:{(timeElapsed % 60).toString().padStart(2, '0')}</span>
          </div>
          <div className="flex items-center gap-2 text-sm sm:text-base md:text-lg font-semibold">
            <Trophy className="h-4 w-4 sm:h-5 sm:w-5 text-warning flex-shrink-0" />
            <span>Score: {score}</span>
          </div>
          <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground uppercase font-bold">
            {difficulty}
          </div>
          {(gameState === "playing" || gameState === "paused") && (
            <Button
              onClick={togglePause}
              variant="outline"
              size="sm"
              className="h-8 sm:h-9 text-xs sm:text-sm"
            >
              {gameState === "paused" ? (
                <>
                  <Play className="mr-1 h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                  <span>Resume</span>
                </>
              ) : (
                <>
                  <Pause className="mr-1 h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                  <span>Pause</span>
                </>
              )}
            </Button>
          )}
          {gameState === "playing" && (
            <Button
              onClick={resetGame}
              variant="outline"
              size="sm"
              className="h-8 sm:h-9 text-xs sm:text-sm"
            >
              <RotateCcw className="mr-1 h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
              <span>Restart</span>
            </Button>
          )}
        </div>

        {gameState === "memorize" && (
          <div className="text-center bg-primary text-primary-foreground rounded-xl p-3 sm:p-4 animate-pulse">
            <p className="text-lg sm:text-xl font-bold">Memorize the cards in {difficulty === "easy" ? "10" : difficulty === "medium" ? "15" : "20"} seconds!</p>
          </div>
        )}

        {gameState === "paused" && (
          <div className="text-center bg-muted text-muted-foreground rounded-xl p-3 sm:p-4">
            <p className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">Game Paused</p>
            <Button onClick={resumeGame} variant="default" size="lg" className="h-10 sm:h-11 text-sm sm:text-base">
              <Play className="mr-2 h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
              <span>Resume Game</span>
            </Button>
          </div>
        )}

        {(gameState === "won" || gameState === "lost") && (
          <div
            className={cn(
              "text-center rounded-xl p-4 sm:p-6 space-y-3 sm:space-y-4",
              gameState === "won"
                ? "bg-success text-success-foreground"
                : "bg-destructive text-destructive-foreground"
            )}
          >
            <h2 className="text-2xl sm:text-3xl font-bold">
              {gameState === "won" ? "🎉 You Won!" : "😢 Game Over"}
            </h2>
            <p className="text-lg sm:text-xl">Final Score: {score}</p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <Button onClick={resetGame} variant="secondary" size="lg" className="h-10 sm:h-11 text-sm sm:text-base">
                <RotateCcw className="mr-2 h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
                <span>Play Again</span>
              </Button>
              <Button onClick={onBackToMenu} variant="outline" size="lg" className="h-10 sm:h-11 text-sm sm:text-base">
                <span>Back to Menu</span>
              </Button>
            </div>
          </div>
        )}

        <div
          className={cn(
            "grid gap-2 sm:gap-3 mx-auto",
            gridSize === 4 && "grid-cols-4 max-w-md",
            gridSize === 6 && "grid-cols-6 max-w-2xl",
            gridSize === 8 && "grid-cols-4 sm:grid-cols-6 md:grid-cols-8 max-w-4xl"
          )}
        >
          {cards.map((card) => (
            <GameCard
              key={card.id}
              card={card}
              onClick={() => handleCardClick(card.id)}
              disabled={gameState !== "playing" || isPaused}
            />
          ))}
        </div>

        <div className="text-center">
          <Button onClick={onBackToMenu} variant="outline" className="h-10 sm:h-11 text-sm sm:text-base">
            <span>Back to Menu</span>
          </Button>
        </div>
      </div>
    </div>
  );
};
