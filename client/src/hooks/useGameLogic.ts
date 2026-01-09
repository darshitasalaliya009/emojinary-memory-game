import { useState, useEffect, useCallback } from "react";
import { Card, Difficulty, DIFFICULTY_CONFIG } from "@/types/game";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

export const useGameLogic = (difficulty: Difficulty, userId: string | null) => {
  const { toast } = useToast();
  const config = DIFFICULTY_CONFIG[difficulty];
  const totalCards = config.gridSize * config.gridSize;

  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [lives, setLives] = useState(config.lives);
  const [gameState, setGameState] = useState<"memorize" | "playing" | "won" | "lost" | "paused">("memorize");
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const initializeGame = useCallback(() => {
    const emojisNeeded = totalCards / 2;
    const selectedEmojis = config.emojis.slice(0, emojisNeeded);
    const pairedEmojis = [...selectedEmojis, ...selectedEmojis];
    
    const shuffled = pairedEmojis
      .sort(() => Math.random() - 0.5)
      .map((emoji, index) => ({
        id: index,
        emoji,
        isFlipped: true,
        isMatched: false,
        isWrong: false,
      }));

    setCards(shuffled);
    setFlippedCards([]);
    setLives(config.lives);
    setGameState("memorize");
    setTimeElapsed(0);
    setIsLocked(false);
    setIsPaused(false);
  }, [totalCards, config]);

  useEffect(() => {
    initializeGame();
  }, [initializeGame]);

  useEffect(() => {
    if (gameState === "memorize") {
      const timer = setTimeout(() => {
        setCards((prev) =>
          prev.map((card) =>
            card.isMatched ? card : { ...card, isFlipped: false }
          )
        );
        setGameState("playing");
      }, config.memorizeTime * 1000);
      return () => clearTimeout(timer);
    }
  }, [gameState, config.memorizeTime]);

  useEffect(() => {
    if (gameState === "playing" && !isPaused) {
      const timer = setInterval(() => {
        setTimeElapsed((prev) => prev + 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [gameState, isPaused]);

  useEffect(() => {
    if (flippedCards.length === 2 && !isLocked) {
      setIsLocked(true);
      const [first, second] = flippedCards;
      const firstCard = cards[first];
      const secondCard = cards[second];

      if (firstCard.emoji === secondCard.emoji) {
        setCards((prev) =>
          prev.map((card) =>
            card.id === first || card.id === second
              ? { ...card, isMatched: true }
              : card
          )
        );
        setFlippedCards([]);
        setIsLocked(false);
      } else {
        setCards((prev) =>
          prev.map((card) =>
            card.id === first || card.id === second
              ? { ...card, isWrong: true }
              : card
          )
        );

        setTimeout(() => {
          setCards((prev) =>
            prev.map((card) =>
              card.id === first || card.id === second
                ? { ...card, isFlipped: false, isWrong: false }
                : card
            )
          );
          setFlippedCards([]);
          setLives((prev) => prev - 1);
          setIsLocked(false);
        }, 1000);
      }
    }
  }, [flippedCards, cards, isLocked]);

  useEffect(() => {
    if (cards.length > 0 && cards.every((card) => card.isMatched)) {
      setGameState("won");
      saveScore();
    }
  }, [cards]);

  useEffect(() => {
    if (lives === 0 && gameState === "playing") {
      setGameState("lost");
    }
  }, [lives, gameState]);

  const saveScore = async () => {
    if (!userId) return;

    const score = calculateScore();
    const { error } = await supabase.from("game_scores").insert({
      user_id: userId,
      score,
      difficulty,
      lives_remaining: lives,
      time_taken: timeElapsed,
    });

    if (error) {
      console.error("Error saving score:", error);
      toast({
        title: "Error",
        description: "Failed to save your score",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Score Saved!",
        description: `Your score: ${score}`,
      });
    }
  };

  const calculateScore = () => {
    const timeBonus = Math.max(0, 300 - timeElapsed);
    const livesBonus = lives * 50;
    const difficultyMultiplier = difficulty === "easy" ? 1 : difficulty === "medium" ? 1.5 : 2;
    return Math.round((timeBonus + livesBonus) * difficultyMultiplier);
  };

  const handleCardClick = (id: number) => {
    if (isLocked || gameState !== "playing" || isPaused) return;
    const card = cards[id];
    if (card.isFlipped || card.isMatched) return;
    if (flippedCards.includes(id)) return;

    setCards((prev) =>
      prev.map((c) => (c.id === id ? { ...c, isFlipped: true } : c))
    );
    setFlippedCards((prev) => [...prev, id]);
  };

  const togglePause = () => {
    if (gameState === "playing") {
      setIsPaused(true);
      setGameState("paused");
    } else if (gameState === "paused") {
      setIsPaused(false);
      setGameState("playing");
    }
  };

  const resumeGame = () => {
    if (gameState === "paused") {
      setIsPaused(false);
      setGameState("playing");
    }
  };

  return {
    cards,
    lives,
    gameState,
    timeElapsed,
    handleCardClick,
    resetGame: initializeGame,
    score: calculateScore(),
    isPaused,
    togglePause,
    resumeGame,
  };
};
