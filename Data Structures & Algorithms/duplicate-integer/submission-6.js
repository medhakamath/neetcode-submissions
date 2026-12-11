class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let nums1=[];
        for(const num of nums){
            if(nums1.includes(num)){
            return true;
        }
        nums1.push(num);
        }
        return false;
        
    }
    
}
