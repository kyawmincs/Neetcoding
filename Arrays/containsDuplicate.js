class Solution {
  /**
   * @param {number[]} nums
   * @return {boolean}
   */
  hasDuplicate(nums) {
    // Best case: O(n) uisng Hash Set
    return nums.length !== new Set(nums).size;
  }
}

// Brute Force
//       for (let i = 0; i < nums.length; i++) {
//           for (let j = i + 1; j < nums.length; j++) {
//               if (nums[i] === nums[j]) {
//                   return true;
//               }
//           }
//       }
//       return false;

// Sort then iterate over to check duplicates
// nums.sort( (a,b) => a - b);
// for (let i = 0; i < nums.length - 1 ; i++) {
//     if (nums[i] === nums[i + 1]) {
//         return true;
//     }
// }
// return false;
// }
