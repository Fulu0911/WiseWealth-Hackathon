import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Pause, Clock } from "lucide-react";
import { useState } from "react";

interface PodcastCardProps {
  title: string;
  duration: string;
  date: string;
  coverArt: string;
}

export function PodcastCard({ title, duration, date, coverArt }: PodcastCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
    console.log(`${isPlaying ? 'Paused' : 'Playing'}: ${title}`);
  };

  return (
    <Card className="group overflow-hidden transition-all hover-elevate active-elevate-2" data-testid="card-podcast">
      <CardContent className="p-4">
        <div className="flex gap-4">
          <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg">
            <img
              src={coverArt}
              alt={title}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
              <Button
                size="icon"
                variant="secondary"
                className="h-10 w-10 rounded-full"
                onClick={handlePlayPause}
                data-testid="button-play-pause"
              >
                {isPlaying ? (
                  <Pause className="h-5 w-5" />
                ) : (
                  <Play className="ml-0.5 h-5 w-5" />
                )}
              </Button>
            </div>
          </div>

          <div className="flex flex-1 flex-col justify-center min-w-0">
            <h4 className="line-clamp-2 font-semibold" data-testid="text-podcast-title">
              {title}
            </h4>
            <div className="mt-1 flex items-center gap-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                <span data-testid="text-podcast-duration">{duration}</span>
              </span>
              <span data-testid="text-podcast-date">{date}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
