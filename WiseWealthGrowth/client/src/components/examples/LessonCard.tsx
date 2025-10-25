import { LessonCard } from '../LessonCard';
import stocksImage from '@assets/generated_images/Stock_market_growth_visualization_5faa2dab.png';

export default function LessonCardExample() {
  return (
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
        image={stocksImage}
        description="Understand how bonds work and how interest rates affect your investments"
      />
      <LessonCard
        title="Real Estate Investment Strategies"
        category="real-estate"
        duration="20 min"
        progress={0}
        image={stocksImage}
        description="Learn how to invest in property and why interest rates matter for real estate"
      />
    </div>
  );
}
