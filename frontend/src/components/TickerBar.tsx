const tickers = [
  { symbol: 'BTC/USD', price: '67,842.50', change: '+2.34%', up: true },
  { symbol: 'ETH/USD', price: '3,521.80', change: '+1.87%', up: true },
  { symbol: 'S&P 500', price: '5,234.18', change: '+0.62%', up: true },
  { symbol: 'NASDAQ', price: '16,742.39', change: '-0.18%', up: false },
  { symbol: 'GOLD', price: '2,341.60', change: '+0.45%', up: true },
  { symbol: 'EUR/USD', price: '1.0842', change: '-0.12%', up: false },
  { symbol: 'AAPL', price: '189.30', change: '+1.23%', up: true },
  { symbol: 'TSLA', price: '248.50', change: '+3.41%', up: true },
  { symbol: 'OIL/WTI', price: '78.42', change: '-0.87%', up: false },
  { symbol: 'GBP/USD', price: '1.2634', change: '+0.09%', up: true },
];

export default function TickerBar() {
  const doubled = [...tickers, ...tickers];

  return (
    <div className="relative bg-navy-mid border-y border-navy-border overflow-hidden py-3">
      <div className="flex animate-ticker whitespace-nowrap">
        {doubled.map((ticker, i) => (
          <div key={i} className="inline-flex items-center gap-2 px-6">
            <span className="font-display font-semibold text-sm text-foreground">{ticker.symbol}</span>
            <span className="text-sm text-muted-foreground">{ticker.price}</span>
            <span className={`text-xs font-semibold px-1.5 py-0.5 rounded ${
              ticker.up
                ? 'text-green-DEFAULT bg-green-muted'
                : 'text-red-400 bg-red-400/10'
            }`}>
              {ticker.change}
            </span>
            <span className="text-navy-border mx-2">|</span>
          </div>
        ))}
      </div>
    </div>
  );
}
