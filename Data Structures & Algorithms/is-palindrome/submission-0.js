class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {

        let cleanStr= this.cleanUp(s);

        return this.isPal(cleanStr);
    }

     cleanUp(s){
        let char = "abcdefghijklmnopqrstuvwxyz0123456789";
        let newS ="";
        for(let i=0;i<s.length;i++){
            let lCase=s[i].toLowerCase();
            if(char.indexOf(lCase)!==-1){
                newS+=lCase;
            }
        }

        return newS;
    }

    isPal(s){
        let left=0;
        let right=s.length-1;

        while(left<right){
            if(s[left]!==s[right]){
                return false;
            }
        left++;
        right--;
        }

        return true;
    }
}
