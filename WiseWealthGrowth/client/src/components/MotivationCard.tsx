import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Flame } from "lucide-react";
import { useState } from "react";

interface MotivationCardProps {
  userName: string;
  personalGoal: string;
  streak: number;
}

export function MotivationCard({ userName, personalGoal, streak }: MotivationCardProps) {
  const [checkedIn, setCheckedIn] = useState(false);

  const handleCheckIn = () => {
    setCheckedIn(true);
    console.log("Daily check-in completed!");
  };

  return (
    <Card className="overflow-hidden border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10 p-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex-1">
          <h3 className="mb-2 text-2xl font-bold" data-testid="text-motivation-greeting">
            Welcome back, {userName}! 👋
          </h3>
          <p className="mb-3 text-base text-muted-foreground" data-testid="text-motivation-message">
            Stay focused and keep building your future. You've got this!
          </p>
          <p className="text-sm font-medium" data-testid="text-personal-goal">
            Daily Goal: {personalGoal}
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 rounded-lg bg-background/50 px-4 py-3">
            <Flame className="h-6 w-6 text-orange-500" />
            <div>
              <p className="text-2xl font-bold tabular-nums" data-testid="text-streak-count">{streak}</p>
              <p className="text-xs text-muted-foreground">day streak</p>
            </div>
          </div>
          
          {!checkedIn ? (
            <Button
              onClick={handleCheckIn}
              className="hover-elevate active-elevate-2"
              data-testid="button-check-in"
            >
              <CheckCircle2 className="mr-2 h-5 w-5" />
              Check In
            </Button>
          ) : (
            <Button
              variant="secondary"
              disabled
              data-testid="button-checked-in"
            >
              <CheckCircle2 className="mr-2 h-5 w-5" />
              Done Today!
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
