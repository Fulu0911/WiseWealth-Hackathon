import { PodcastCard } from '../PodcastCard';
import coverArt from '@assets/generated_images/Stock_market_growth_visualization_5faa2dab.png';

export default function PodcastCardExample() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <PodcastCard
        title="The Psychology of Wealth Building"
        duration="45 min"
        date="Oct 20, 2025"
        coverArt={coverArt}
      />
      <PodcastCard
        title="Real Estate vs Stocks: Where to Start?"
        duration="32 min"
        date="Oct 18, 2025"
        coverArt={coverArt}
      />
    </div>
  );
}
