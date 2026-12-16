class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let left = 0;
        let right = heights.length-1;
        let width=0;
        let maxima=0;

        while(left<right){
            let max=0;
            width = right - left;
            max=Math.min(heights[left],heights[right])*width;
            maxima = Math.max(maxima,max);

            if(heights[left]<=heights[right]){
                left++;
            }
            else{
                right--;
            }

        }

        return maxima;
    }
}
