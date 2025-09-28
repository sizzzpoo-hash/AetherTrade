// Generate some random candlestick data for display purposes
export function generateCandlestickData(count = 100) {
  const data = [];
  let time = Math.floor(new Date().getTime() / 1000);
  let price = 50000 + (Math.random() - 0.5) * 10000;

  for (let i = 0; i < count; i++) {
    const open = price;
    const close = open + (Math.random() - 0.5) * 1000;
    const high = Math.max(open, close) + Math.random() * 500;
    const low = Math.min(open, close) - Math.random() * 500;

    data.unshift({
      time: time,
      open,
      high,
      low,
      close,
    });

    price = close;
    time -= 24 * 60 * 60; // Subtract one day in seconds
  }

  return data;
}
