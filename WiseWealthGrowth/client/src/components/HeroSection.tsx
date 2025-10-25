import { Button } from "@/components/ui/button";
import { ArrowRight, TrendingUp } from "lucide-react";
import heroImage from "@assets/generated_images/Young_investors_collaborating_workspace_714b88c8.png";

export function HeroSection() {
  return (
    <section className="relative h-[70vh] min-h-[500px] w-full overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-black/30" />
      </div>
      
      <div className="relative z-10 flex h-full items-center">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="mb-6 text-5xl font-bold leading-tight text-white lg:text-6xl" data-testid="text-hero-title">
              Build Wealth Through Ownership
            </h1>
            <p className="mb-8 text-xl text-white/90 lg:text-2xl" data-testid="text-hero-subtitle">
              Learn to invest in stocks, real estate, and ETFs. Master the art of building wealth by owning assets, not just saving.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover-elevate active-elevate-2"
                data-testid="button-get-started"
              >
                Get Started <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 bg-white/10 text-white backdrop-blur-sm hover-elevate active-elevate-2"
                data-testid="button-explore-lessons"
              >
                <TrendingUp className="mr-2 h-5 w-5" />
                Explore Lessons
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
