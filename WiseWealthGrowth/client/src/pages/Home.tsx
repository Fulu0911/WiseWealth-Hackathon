import { HeroSection } from "@/components/HeroSection";
import { LessonCard } from "@/components/LessonCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, BookOpen, Headphones, Target, ArrowRight } from "lucide-react";
import stocksImage from "@assets/generated_images/Stock_market_growth_visualization_5faa2dab.png";
import realEstateImage from "@assets/generated_images/Modern_real_estate_investment_9191782b.png";
import etfImage from "@assets/generated_images/Diversified_investment_ETF_concept_02d68cca.png";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-bold">Why Build Wealth Through Ownership?</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Learn how to grow your wealth by owning assets that appreciate and generate income over time.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <Card className="hover-elevate transition-all">
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Stock Ownership</h3>
                <p className="text-muted-foreground">
                  Own shares in companies and benefit from their growth and dividend payments.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate transition-all">
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Bonds & Fixed Income</h3>
                <p className="text-muted-foreground">
                  Understand how bonds work and how interest rates impact your investment returns.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate transition-all">
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <BookOpen className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Real Estate Assets</h3>
                <p className="text-muted-foreground">
                  Invest in property to generate rental income and long-term capital appreciation.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="bg-muted/30 py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-bold">Featured Lessons</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Start your wealth-building journey with our expertly crafted lessons
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <LessonCard
              title="Understanding Stock Market Basics"
              category="stocks"
              duration="15 min"
              progress={0}
              image={stocksImage}
              description="Learn how to buy shares in companies and benefit from their growth"
            />
            <LessonCard
              title="Bonds & Interest Rates"
              category="bonds"
              duration="18 min"
              progress={0}
              image={etfImage}
              description="Understand how bonds work and how interest rates affect your investments"
            />
            <LessonCard
              title="Real Estate Investment"
              category="real-estate"
              duration="20 min"
              progress={0}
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
              progress={0}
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

          <div className="mt-12 text-center">
            <Button size="lg" className="hover-elevate active-elevate-2" data-testid="button-view-all-lessons">
              View All Lessons
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="mb-6 text-4xl font-bold">Learn from Expert Podcasts</h2>
              <p className="mb-6 text-lg text-muted-foreground">
                Tune in to our curated collection of financial literacy podcasts featuring industry experts, 
                successful investors, and wealth-building strategies.
              </p>
              <ul className="mb-8 space-y-3">
                <li className="flex items-start gap-3">
                  <Headphones className="mt-1 h-5 w-5 shrink-0 text-primary" />
                  <span>Weekly episodes on investment strategies</span>
                </li>
                <li className="flex items-start gap-3">
                  <Headphones className="mt-1 h-5 w-5 shrink-0 text-primary" />
                  <span>Interviews with successful South African investors</span>
                </li>
                <li className="flex items-start gap-3">
                  <Headphones className="mt-1 h-5 w-5 shrink-0 text-primary" />
                  <span>Market analysis and JSE insights</span>
                </li>
              </ul>
              <Button size="lg" variant="outline" className="hover-elevate active-elevate-2" data-testid="button-browse-podcasts">
                Browse Podcasts
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>

            <div className="relative">
              <img
                src={stocksImage}
                alt="Podcast learning"
                className="rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-primary/10 to-primary/5 py-20">
        <div className="mx-auto max-w-4xl px-4 text-center lg:px-8">
          <h2 className="mb-6 text-4xl font-bold">Ready to Build Your Wealth?</h2>
          <p className="mb-8 text-lg text-muted-foreground">
            Join thousands of young investors learning to build wealth through ownership. 
            Start your journey today with personalized lessons and real-time JSE tracking.
          </p>
          <Button size="lg" className="hover-elevate active-elevate-2" data-testid="button-cta-start">
            Start Learning Now
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>
    </div>
  );
}
