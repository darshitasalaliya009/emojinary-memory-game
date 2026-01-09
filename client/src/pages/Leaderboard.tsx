import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trophy, ArrowLeft, Medal } from "lucide-react";
import { Difficulty } from "@/types/game";

interface Score {
  id: string;
  score: number;
  difficulty: Difficulty;
  lives_remaining: number;
  time_taken: number;
  created_at: string;
  profiles: {
    username: string;
  } | null;
}

const Leaderboard = () => {
  const navigate = useNavigate();
  const [scores, setScores] = useState<Record<Difficulty, Score[]>>({
    easy: [],
    medium: [],
    hard: [],
  });

  useEffect(() => {
    fetchScores();
  }, []);

  const fetchScores = async () => {
    const difficulties: Difficulty[] = ["easy", "medium", "hard"];
    const fetchedScores: Record<Difficulty, Score[]> = {
      easy: [],
      medium: [],
      hard: [],
    };
    
    for (const diff of difficulties) {
      const { data, error } = await supabase
        .from("game_scores")
        .select("*, profiles(username)")
        .eq("difficulty", diff)
        .order("score", { ascending: false })
        .limit(10);

      if (!error && data) {
        fetchedScores[diff] = data;
      }
    }

    // Add dummy data if no scores exist
    const dummyData: Record<Difficulty, Score[]> = {
      easy: [
        { id: "dummy-1", score: 2500, difficulty: "easy", lives_remaining: 5, time_taken: 120, created_at: new Date().toISOString(), profiles: { username: "MemoryMaster" } },
        { id: "dummy-2", score: 2200, difficulty: "easy", lives_remaining: 6, time_taken: 135, created_at: new Date().toISOString(), profiles: { username: "BrainTrainer" } },
        { id: "dummy-3", score: 2000, difficulty: "easy", lives_remaining: 4, time_taken: 150, created_at: new Date().toISOString(), profiles: { username: "QuickThinker" } },
      ],
      medium: [
        { id: "dummy-4", score: 3500, difficulty: "medium", lives_remaining: 8, time_taken: 180, created_at: new Date().toISOString(), profiles: { username: "ProGamer" } },
        { id: "dummy-5", score: 3200, difficulty: "medium", lives_remaining: 7, time_taken: 200, created_at: new Date().toISOString(), profiles: { username: "MindBender" } },
        { id: "dummy-6", score: 3000, difficulty: "medium", lives_remaining: 6, time_taken: 220, created_at: new Date().toISOString(), profiles: { username: "SpeedRunner" } },
      ],
      hard: [
        { id: "dummy-7", score: 5000, difficulty: "hard", lives_remaining: 15, time_taken: 300, created_at: new Date().toISOString(), profiles: { username: "ElitePlayer" } },
        { id: "dummy-8", score: 4800, difficulty: "hard", lives_remaining: 12, time_taken: 320, created_at: new Date().toISOString(), profiles: { username: "Champion" } },
        { id: "dummy-9", score: 4500, difficulty: "hard", lives_remaining: 10, time_taken: 350, created_at: new Date().toISOString(), profiles: { username: "Legend" } },
      ],
    };

    // Merge dummy data with real data, prioritizing real data
    setScores({
      easy: fetchedScores.easy.length > 0 ? fetchedScores.easy : dummyData.easy,
      medium: fetchedScores.medium.length > 0 ? fetchedScores.medium : dummyData.medium,
      hard: fetchedScores.hard.length > 0 ? fetchedScores.hard : dummyData.hard,
    });
  };

  const getMedalColor = (index: number) => {
    if (index === 0) return "text-warning";
    if (index === 1) return "text-muted-foreground";
    if (index === 2) return "text-amber-600";
    return "text-muted-foreground";
  };

  const renderScoreList = (difficulty: Difficulty) => (
    <div className="space-y-2 sm:space-y-3">
      {scores[difficulty].length === 0 ? (
        <p className="text-center text-muted-foreground py-8 text-sm sm:text-base">
          No scores yet. Be the first!
        </p>
      ) : (
        scores[difficulty].map((score, index) => (
          <div
            key={score.id}
            className="flex items-center gap-3 sm:gap-4 bg-card p-3 sm:p-4 rounded-lg shadow-[var(--shadow-card)] hover:scale-[1.01] sm:hover:scale-[1.02] transition-transform"
          >
            <div className={`text-lg sm:text-2xl font-bold ${getMedalColor(index)} flex-shrink-0`}>
              {index < 3 ? <Medal className="h-5 w-5 sm:h-6 sm:w-6" /> : `#${index + 1}`}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm sm:text-base truncate">
                {score.profiles?.username || "Anonymous"}
              </p>
              <p className="text-xs sm:text-sm text-muted-foreground">
                {new Date(score.created_at).toLocaleDateString()}
              </p>
            </div>
            <div className="text-right flex-shrink-0">
              <p className="text-lg sm:text-xl font-bold text-primary">{score.score}</p>
              <p className="text-xs text-muted-foreground">
                {Math.floor(score.time_taken / 60)}:{(score.time_taken % 60).toString().padStart(2, '0')}
              </p>
            </div>
          </div>
        ))
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/20 via-background to-secondary/20 p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6">
        <Button onClick={() => navigate("/")} variant="outline" className="h-10 sm:h-11 text-sm sm:text-base">
          <ArrowLeft className="mr-2 h-4 w-4 flex-shrink-0" />
          <span>Back to Menu</span>
        </Button>

        <Card className="shadow-[var(--shadow-card)]">
          <CardHeader className="text-center px-4 sm:px-6 pt-6 sm:pt-8">
            <div className="flex items-center justify-center gap-2 sm:gap-3 mb-2">
              <Trophy className="h-6 w-6 sm:h-8 sm:w-8 text-warning flex-shrink-0" />
              <CardTitle className="text-2xl sm:text-3xl font-bold">Leaderboard</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="px-4 sm:px-6 pb-6 sm:pb-8">
            <Tabs defaultValue="easy" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="easy" className="text-xs sm:text-sm">Easy</TabsTrigger>
                <TabsTrigger value="medium" className="text-xs sm:text-sm">Medium</TabsTrigger>
                <TabsTrigger value="hard" className="text-xs sm:text-sm">Hard</TabsTrigger>
              </TabsList>
              <TabsContent value="easy" className="mt-4 sm:mt-6">
                {renderScoreList("easy")}
              </TabsContent>
              <TabsContent value="medium" className="mt-4 sm:mt-6">
                {renderScoreList("medium")}
              </TabsContent>
              <TabsContent value="hard" className="mt-4 sm:mt-6">
                {renderScoreList("hard")}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Leaderboard;
