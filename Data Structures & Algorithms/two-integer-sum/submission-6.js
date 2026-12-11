class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {

        let map=new Map();
        let complement;
        for(const[i,num] of nums.entries()){
            complement = target - num;

            if(map.has(complement)){
                return [map.get(complement),i];
            }

            map.set(num , i);

        }
    }
}
