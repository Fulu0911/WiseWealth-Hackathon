import { MotivationCard } from "@/components/MotivationCard";
import { LessonCard } from "@/components/LessonCard";
import { StockCard } from "@/components/StockCard";
import { PodcastCard } from "@/components/PodcastCard";
import { InvestmentSimulator } from "@/components/InvestmentSimulator";
import { BookOpen, TrendingUp, Headphones, Calculator } from "lucide-react";
import stocksImage from "@assets/generated_images/Stock_market_growth_visualization_5faa2dab.png";
import realEstateImage from "@assets/generated_images/Modern_real_estate_investment_9191782b.png";
import etfImage from "@assets/generated_images/Diversified_investment_ETF_concept_02d68cca.png";

export default function Dashboard() {
  const mockSparkline1 = [100, 102, 101, 105, 108, 107, 110];
  const mockSparkline2 = [150, 148, 145, 143, 140, 142, 141];
  const mockSparkline3 = [200, 205, 203, 210, 215, 213, 218];

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        <div className="mb-8">
          <MotivationCard
            userName="Alex"
            personalGoal="Practice guitar for 30 minutes"
            streak={7}
          />
        </div>

        <section className="mb-12">
          <div className="mb-6 flex items-center gap-3">
            <BookOpen className="h-6 w-6 text-primary" />
            <h2 className="text-3xl font-bold">Continue Learning</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <LessonCard
              title="Understanding Stock Market Basics"
              category="stocks"
              duration="15 min"
              progress={60}
              image={stocksImage}
              description="Learn how to buy shares in companies and benefit from their growth"
            />
            <LessonCard
              title="Bonds & Interest Rates"
              category="bonds"
              duration="18 min"
              progress={30}
              image={etfImage}
              description="Understand how bonds work and how interest rates affect your investments"
            />
            <LessonCard
              title="Real Estate Investment"
              category="real-estate"
              duration="20 min"
              progress={15}
              image={realEstateImage}
              description="Learn how to invest in property and why interest rates matter for real estate"
            />
            <LessonCard
              title="Inflation & Purchasing Power"
              category="macro"
              duration="12 min"
              progress={0}
              image={stocksImage}
              description="How rising prices affect your money and why you need to invest"
            />
            <LessonCard
              title="Risk, Reward & Diversification"
              category="principles"
              duration="16 min"
              progress={45}
              image={etfImage}
              description="Master the fundamentals of smart investing and long-term wealth building"
            />
            <LessonCard
              title="Interest Rates & Company Performance"
              category="macro"
              duration="14 min"
              progress={0}
              image={realEstateImage}
              description="Why property and logistics companies struggle when rates rise"
            />
          </div>
        </section>

        <section className="mb-12">
          <div className="mb-6 flex items-center gap-3">
            <TrendingUp className="h-6 w-6 text-primary" />
            <h2 className="text-3xl font-bold">Your Watchlist</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <StockCard
              symbol="AGL"
              name="AngloGold Ashanti Ltd"
              price={287.50}
              change={12.30}
              changePercent={4.47}
              sparklineData={mockSparkline1}
              isFavorite={true}
            />
            <StockCard
              symbol="SHP"
              name="Shoprite Holdings Ltd"
              price={184.20}
              change={-3.80}
              changePercent={-2.02}
              sparklineData={mockSparkline2}
              isFavorite={true}
            />
            <StockCard
              symbol="NPN"
              name="Naspers Ltd"
              price={3245.00}
              change={89.50}
              changePercent={2.84}
              sparklineData={mockSparkline3}
              isFavorite={false}
            />
          </div>
        </section>

        <div className="mb-12 grid gap-6 lg:grid-cols-2">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <Calculator className="h-6 w-6 text-primary" />
              <h2 className="text-3xl font-bold">Investment Tools</h2>
            </div>
            <InvestmentSimulator />
          </div>

          <div>
            <div className="mb-6 flex items-center gap-3">
              <Headphones className="h-6 w-6 text-primary" />
              <h2 className="text-3xl font-bold">Latest Podcasts</h2>
            </div>
            <div className="space-y-4">
              <PodcastCard
                title="The Psychology of Wealth Building"
                duration="45 min"
                date="Oct 20, 2025"
                coverArt={stocksImage}
              />
              <PodcastCard
                title="Real Estate vs Stocks: Where to Start?"
                duration="32 min"
                date="Oct 18, 2025"
                coverArt={realEstateImage}
              />
              <PodcastCard
                title="Understanding Market Cycles and Timing"
                duration="38 min"
                date="Oct 15, 2025"
                coverArt={etfImage}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
