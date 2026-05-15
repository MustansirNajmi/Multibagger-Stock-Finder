/**
 * Calculate a stock's score based on fundamental metrics.
 * Maximum score: 120
 *
 * Scoring rules:
 *   Revenue Growth > 10%          → +30 points
 *   Profit Growth  > 10%          → +20 points
 *   ROE            > 20%          → +30 points
 *   Debt ratio     < 0.5          → +20 points
 *   P/E Ratio      > 0 AND < 25   → +20 points
 */
function calculateScore(stock) {
    let score = 0;

    if (stock.revenueGrowth > 10) score += 30;
    if (stock.profitGrowth > 10) score += 20;
    if (stock.roe > 20) score += 30;
    if (stock.debt < 0.5) score += 20;

    // P/E Ratio scoring — lower P/E indicates undervaluation
    if (stock.peRatio > 0 && stock.peRatio < 25) score += 20;

    return score;
}

module.exports = calculateScore;
