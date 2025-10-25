import { StockCard } from '../StockCard';

export default function StockCardExample() {
  const mockSparkline1 = [100, 102, 101, 105, 108, 107, 110];
  const mockSparkline2 = [150, 148, 145, 143, 140, 142, 141];

  return (
    <div className="grid gap-4 md:grid-cols-2">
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
      />
    </div>
  );
}
