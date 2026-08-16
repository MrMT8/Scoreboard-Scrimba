import { getStockData } from './fakeStockAPI.js'

/* 
Challenge:
1. Fetch stock data at regular intervals using setInterval.
2. Compare the current price with the previous price to determine if the stock went UP, DOWN, or stayed the SAME.
3. Render the stock name, symbol, price, timestamp, and correct SVG icon (green for up, red for down, grey for unchanged).
*/

const tickerContainer = document.getElementById('ticker-container')

let prevPrice = 0

function renderStockTicker() {
  const stock = getStockData()
  const currentPrice = parseFloat(stock.price)
  
  // Determine price direction and select appropriate SVG
  let svgFile = 'grey.svg' // default for same price
  
  if (currentPrice > prevPrice) {
    svgFile = 'green.svg' // up arrow
  } else if (currentPrice < prevPrice) {
    svgFile = 'red.svg' // down arrow
  }
  
  // Render to DOM
  tickerContainer.innerHTML = `
    <img src="${svgFile}" alt="price direction" class="icon">
    <div>
      <div class="stock-name">${stock.name}</div>
      <div class="stock-sym">${stock.sym}</div>
    </div>
    <div>
      <div class="stock-price">$${stock.price}</div>
      <div class="stock-time">${stock.time}</div>
    </div>
  `
  
  // Update previous price for next comparison
  prevPrice = currentPrice
}

setInterval(renderStockTicker, 1500)