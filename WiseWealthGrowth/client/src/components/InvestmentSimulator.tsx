import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { useState } from "react";
import { TrendingUp } from "lucide-react";

export function InvestmentSimulator() {
  const [initialAmount, setInitialAmount] = useState(10000);
  const [monthlyContribution, setMonthlyContribution] = useState(500);
  const [years, setYears] = useState(10);
  const [returnRate] = useState(12);

  const calculateFutureValue = () => {
    const monthlyRate = returnRate / 100 / 12;
    const months = years * 12;
    
    const futureValueInitial = initialAmount * Math.pow(1 + monthlyRate, months);
    
    const futureValueContributions = monthlyContribution * 
      ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);
    
    return futureValueInitial + futureValueContributions;
  };

  const futureValue = calculateFutureValue();
  const totalContributions = initialAmount + (monthlyContribution * years * 12);
  const totalGains = futureValue - totalContributions;

  return (
    <Card data-testid="card-investment-simulator">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-primary" />
          Investment Growth Simulator
        </CardTitle>
        <CardDescription>
          See how your investments could grow over time
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="initial-amount">Initial Investment</Label>
              <span className="text-sm font-semibold tabular-nums" data-testid="text-initial-amount">
                R {initialAmount.toLocaleString()}
              </span>
            </div>
            <Slider
              id="initial-amount"
              min={1000}
              max={100000}
              step={1000}
              value={[initialAmount]}
              onValueChange={(value) => setInitialAmount(value[0])}
              data-testid="slider-initial-amount"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="monthly-contribution">Monthly Contribution</Label>
              <span className="text-sm font-semibold tabular-nums" data-testid="text-monthly-contribution">
                R {monthlyContribution.toLocaleString()}
              </span>
            </div>
            <Slider
              id="monthly-contribution"
              min={0}
              max={5000}
              step={100}
              value={[monthlyContribution]}
              onValueChange={(value) => setMonthlyContribution(value[0])}
              data-testid="slider-monthly-contribution"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="years">Investment Period</Label>
              <span className="text-sm font-semibold tabular-nums" data-testid="text-years">
                {years} years
              </span>
            </div>
            <Slider
              id="years"
              min={1}
              max={30}
              step={1}
              value={[years]}
              onValueChange={(value) => setYears(value[0])}
              data-testid="slider-years"
            />
          </div>
        </div>

        <div className="rounded-lg bg-primary/5 p-6">
          <div className="mb-4 text-center">
            <p className="text-sm text-muted-foreground">Estimated Future Value</p>
            <p className="text-4xl font-bold tabular-nums text-primary" data-testid="text-future-value">
              R {futureValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 border-t border-border pt-4">
            <div>
              <p className="text-xs text-muted-foreground">Total Contributions</p>
              <p className="text-lg font-semibold tabular-nums" data-testid="text-total-contributions">
                R {totalContributions.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Investment Gains</p>
              <p className="text-lg font-semibold tabular-nums text-green-600 dark:text-green-400" data-testid="text-total-gains">
                R {totalGains.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </p>
            </div>
          </div>
          <p className="mt-4 text-center text-xs text-muted-foreground">
            Assuming {returnRate}% average annual return
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
