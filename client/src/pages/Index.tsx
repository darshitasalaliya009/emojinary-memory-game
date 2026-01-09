import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { GameBoard } from "@/components/GameBoard";
import { Difficulty } from "@/types/game";
import { Trophy, User, Gamepad2 } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user || null);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user || null);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (selectedDifficulty) {
    return (
      <GameBoard
        difficulty={selectedDifficulty}
        userId={user?.id || null}
        onBackToMenu={() => setSelectedDifficulty(null)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/20 via-background to-secondary/20 flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <Card className="w-full max-w-2xl shadow-[var(--shadow-card)]">
        <CardHeader className="text-center space-y-4 px-4 sm:px-6 pt-6 sm:pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <Gamepad2 className="h-10 w-10 sm:h-12 sm:w-12 text-primary flex-shrink-0" />
            <CardTitle className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Emojinary- Memory Game
            </CardTitle>
          </div>
          <CardDescription className="text-base sm:text-lg">
            Test your memory and compete with players worldwide!
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 px-4 sm:px-6 pb-6 sm:pb-8">
          <div className="space-y-4">
            <div className="text-center">
              <h3 className="text-lg sm:text-xl font-semibold">Select Difficulty</h3>
            </div>
            <div className="grid gap-3 sm:gap-4">
              <Button
                size="lg"
                variant="default"
                className="h-14 sm:h-16 text-base sm:text-lg w-full bg-green-600 hover:bg-green-700 text-white"
                onClick={() => setSelectedDifficulty("easy")}
              >
                <span className="text-center">Easy (4x4, 8 lives, 10s memorize)</span>
              </Button>
              <Button
                size="lg"
                variant="default"
                className="h-14 sm:h-16 text-base sm:text-lg w-full bg-yellow-600 hover:bg-yellow-700 text-white"
                onClick={() => setSelectedDifficulty("medium")}
              >
                <span className="text-center">Medium (6x6, 12 lives, 15s memorize)</span>
              </Button>
              <Button
                size="lg"
                variant="default"
                className="h-14 sm:h-16 text-base sm:text-lg w-full bg-red-600 hover:bg-red-700 text-white"
                onClick={() => setSelectedDifficulty("hard")}
              >
                <span className="text-center">Hard (8x8, 20 lives, 20s memorize)</span>
              </Button>
            </div>
          </div>

          <div className="border-t pt-6 space-y-3">
            <Button
              size="lg"
              variant="default"
              className="w-full h-12 text-base sm:text-lg"
              onClick={() => navigate("/leaderboard")}
            >
              <Trophy className="mr-2 h-5 w-5 flex-shrink-0" />
              <span>View Leaderboard</span>
            </Button>
            {user ? (
              <Button
                size="lg"
                variant="secondary"
                className="w-full h-12 text-base sm:text-lg"
                onClick={() => navigate("/profile")}
              >
                <User className="mr-2 h-5 w-5 flex-shrink-0" />
                <span>My Profile</span>
              </Button>
            ) : (
              <Button
                size="lg"
                variant="secondary"
                className="w-full h-12 text-base sm:text-lg"
                onClick={() => navigate("/auth")}
              >
                <span>Sign In to Save Progress</span>
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Index;
