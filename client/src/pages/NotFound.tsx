import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Home } from "lucide-react";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/20 via-background to-secondary/20 p-4 sm:p-6 lg:p-8">
      <Card className="w-full max-w-md shadow-[var(--shadow-card)]">
        <CardHeader className="text-center px-4 sm:px-6 pt-6 sm:pt-8">
          <CardTitle className="text-4xl sm:text-5xl md:text-6xl font-bold mb-2">404</CardTitle>
          <CardDescription className="text-base sm:text-lg">
            Oops! Page not found
          </CardDescription>
        </CardHeader>
        <CardContent className="px-4 sm:px-6 pb-6 sm:pb-8">
          <Button
            onClick={() => navigate("/")}
            className="w-full h-10 sm:h-11 text-sm sm:text-base"
            size="lg"
          >
            <Home className="mr-2 h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
            <span>Return to Home</span>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default NotFound;
