import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Star } from "lucide-react";
import { useState } from "react";
import { LineChart, Line, ResponsiveContainer } from "recharts";

interface StockCardProps {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  sparklineData: number[];
  isFavorite?: boolean;
}

export function StockCard({
  symbol,
  name,
  price,
  change,
  changePercent,
  sparklineData,
  isFavorite = false,
}: StockCardProps) {
  const [favorite, setFavorite] = useState(isFavorite);
  const isPositive = change >= 0;

  const chartData = sparklineData.map((value, index) => ({ index, value }));

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorite(!favorite);
    console.log(`${favorite ? 'Removed from' : 'Added to'} watchlist: ${symbol}`);
  };

  return (
    <Card
      className="group cursor-pointer overflow-hidden p-4 transition-all hover-elevate active-elevate-2"
      data-testid={`card-stock-${symbol}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-bold tabular-nums" data-testid="text-stock-symbol">
              {symbol}
            </h3>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 shrink-0"
              onClick={handleToggleFavorite}
              data-testid={`button-favorite-${symbol}`}
            >
              <Star
                className={`h-4 w-4 transition-colors ${
                  favorite ? "fill-yellow-500 text-yellow-500" : "text-muted-foreground"
                }`}
              />
            </Button>
          </div>
          <p className="truncate text-sm text-muted-foreground" data-testid="text-stock-name">
            {name}
          </p>
          
          <div className="mt-3">
            <p className="text-2xl font-bold tabular-nums" data-testid="text-stock-price">
              R {price.toFixed(2)}
            </p>
            <div className="mt-1 flex items-center gap-2">
              <Badge
                variant="secondary"
                className={`${
                  isPositive
                    ? "bg-green-500/10 text-green-700 dark:text-green-400"
                    : "bg-red-500/10 text-red-700 dark:text-red-400"
                }`}
              >
                <span className="flex items-center gap-1" data-testid="text-stock-change">
                  {isPositive ? (
                    <TrendingUp className="h-3 w-3" />
                  ) : (
                    <TrendingDown className="h-3 w-3" />
                  )}
                  {isPositive ? "+" : ""}
                  {changePercent.toFixed(2)}%
                </span>
              </Badge>
              <span className="text-sm text-muted-foreground tabular-nums">
                {isPositive ? "+" : ""}R {change.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        <div className="h-16 w-24 shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <Line
                type="monotone"
                dataKey="value"
                stroke={isPositive ? "#22c55e" : "#ef4444"}
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </Card>
  );
}
