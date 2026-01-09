import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ArrowLeft, Trophy, Target, Clock, Heart } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Stats {
  totalGames: number;
  totalWins: number;
  avgScore: number;
  avgTime: number;
  bestScore: number;
}

const Profile = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [username, setUsername] = useState("");
  const [stats, setStats] = useState<Stats>({
    totalGames: 0,
    totalWins: 0,
    avgScore: 0,
    avgTime: 0,
    bestScore: 0,
  });

  useEffect(() => {
    fetchProfile();
    fetchStats();
  }, []);

  const fetchProfile = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      const { data } = await supabase
        .from("profiles")
        .select("username")
        .eq("id", user.id)
        .single();
      
      if (data) setUsername(data.username || "Player");
    }
  };

  const fetchStats = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data: scores } = await supabase
      .from("game_scores")
      .select("*")
      .eq("user_id", user.id);

    if (scores && scores.length > 0) {
      const totalGames = scores.length;
      const totalWins = scores.filter(s => s.lives_remaining > 0).length;
      
      setStats({
        totalGames: totalGames,
        totalWins: totalWins,
        avgScore: Math.round(scores.reduce((acc, s) => acc + s.score, 0) / totalGames),
        avgTime: Math.round(scores.reduce((acc, s) => acc + s.time_taken, 0) / totalGames),
        bestScore: Math.max(...scores.map(s => s.score)),
      });
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    toast({
      title: "Signed out",
      description: "You have been signed out successfully",
    });
    navigate("/auth");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/20 via-background to-secondary/20 p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6">
        <Button onClick={() => navigate("/")} variant="outline" className="h-10 sm:h-11 text-sm sm:text-base">
          <ArrowLeft className="mr-2 h-4 w-4 flex-shrink-0" />
          <span>Back to Menu</span>
        </Button>

        <Card className="shadow-[var(--shadow-card)]">
          <CardHeader className="text-center px-4 sm:px-6 pt-6 sm:pt-8">
            <div className="flex flex-col items-center gap-4">
              <Avatar className="h-20 w-20 sm:h-24 sm:w-24">
                <AvatarFallback className="text-2xl sm:text-3xl bg-primary text-primary-foreground">
                  {username[0]?.toUpperCase() || "P"}
                </AvatarFallback>
              </Avatar>
              <CardTitle className="text-2xl sm:text-3xl font-bold">{username}</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-6 px-4 sm:px-6 pb-6 sm:pb-8">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
              <div className="bg-muted rounded-lg p-3 sm:p-4 text-center">
                <Target className="h-6 w-6 sm:h-8 sm:w-8 mx-auto mb-2 text-primary" />
                <p className="text-xl sm:text-2xl font-bold">{stats.totalGames}</p>
                <p className="text-xs sm:text-sm text-muted-foreground">Games Played</p>
              </div>
              <div className="bg-muted rounded-lg p-3 sm:p-4 text-center">
                <Trophy className="h-6 w-6 sm:h-8 sm:w-8 mx-auto mb-2 text-success" />
                <p className="text-xl sm:text-2xl font-bold">{stats.totalWins}</p>
                <p className="text-xs sm:text-sm text-muted-foreground">Wins</p>
              </div>
              <div className="bg-muted rounded-lg p-3 sm:p-4 text-center">
                <Heart className="h-6 w-6 sm:h-8 sm:w-8 mx-auto mb-2 text-destructive" />
                <p className="text-xl sm:text-2xl font-bold">
                  {stats.totalGames > 0
                    ? Math.round((stats.totalWins / stats.totalGames) * 100)
                    : 0}%
                </p>
                <p className="text-xs sm:text-sm text-muted-foreground">Win Rate</p>
              </div>
              <div className="bg-muted rounded-lg p-3 sm:p-4 text-center">
                <Trophy className="h-6 w-6 sm:h-8 sm:w-8 mx-auto mb-2 text-warning" />
                <p className="text-xl sm:text-2xl font-bold">{stats.bestScore}</p>
                <p className="text-xs sm:text-sm text-muted-foreground">Best Score</p>
              </div>
              <div className="bg-muted rounded-lg p-3 sm:p-4 text-center">
                <Trophy className="h-6 w-6 sm:h-8 sm:w-8 mx-auto mb-2 text-secondary" />
                <p className="text-xl sm:text-2xl font-bold">{stats.avgScore}</p>
                <p className="text-xs sm:text-sm text-muted-foreground">Avg Score</p>
              </div>
              <div className="bg-muted rounded-lg p-3 sm:p-4 text-center">
                <Clock className="h-6 w-6 sm:h-8 sm:w-8 mx-auto mb-2 text-primary" />
                <p className="text-xl sm:text-2xl font-bold">
                  {Math.floor(stats.avgTime / 60)}:{(stats.avgTime % 60).toString().padStart(2, '0')}
                </p>
                <p className="text-xs sm:text-sm text-muted-foreground">Avg Time</p>
              </div>
            </div>

            <Button onClick={handleSignOut} variant="destructive" className="w-full h-10 sm:h-11 text-sm sm:text-base">
              Sign Out
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Profile;
