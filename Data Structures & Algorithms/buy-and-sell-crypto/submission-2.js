class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {

        let currentMin = prices[0];
        let currentMax = 0;

        for(let i=0;i<prices.length;i++){
            currentMin=Math.min(currentMin,prices[i]);
            currentMax = Math.max(currentMax,prices[i]-currentMin);
        }

        return currentMax;
    }
}
