import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { BookOpen, Clock } from "lucide-react";

interface LessonCardProps {
  title: string;
  category: "stocks" | "bonds" | "real-estate" | "macro" | "principles";
  duration: string;
  progress: number;
  image: string;
  description: string;
}

const categoryColors = {
  stocks: "bg-blue-500/10 text-blue-700 dark:text-blue-400",
  bonds: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
  "real-estate": "bg-green-500/10 text-green-700 dark:text-green-400",
  macro: "bg-purple-500/10 text-purple-700 dark:text-purple-400",
  principles: "bg-cyan-500/10 text-cyan-700 dark:text-cyan-400",
};

const categoryLabels = {
  stocks: "Stocks",
  bonds: "Bonds",
  "real-estate": "Real Estate",
  macro: "Macro Economics",
  principles: "Investing Principles",
};

export function LessonCard({ title, category, duration, progress, image, description }: LessonCardProps) {
  return (
    <Card className="group overflow-hidden transition-all hover-elevate active-elevate-2 cursor-pointer" data-testid={`card-lesson-${category}`}>
      <div className="relative aspect-video overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <Badge className={`absolute left-4 top-4 ${categoryColors[category]}`}>
          {categoryLabels[category]}
        </Badge>
      </div>
      
      <CardHeader className="pb-3">
        <h3 className="line-clamp-2 text-xl font-semibold" data-testid="text-lesson-title">
          {title}
        </h3>
        <p className="line-clamp-2 text-sm text-muted-foreground" data-testid="text-lesson-description">
          {description}
        </p>
      </CardHeader>
      
      <CardContent className="pb-3">
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span data-testid="text-lesson-duration">{duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <BookOpen className="h-4 w-4" />
            <span data-testid="text-lesson-progress">{progress}% complete</span>
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="pt-0">
        <Progress value={progress} className="h-2" data-testid="progress-lesson" />
      </CardFooter>
    </Card>
  );
}
