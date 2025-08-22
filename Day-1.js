//Leetcode-1 => TwoSum


/* Example 1:

Input: nums = [2,7,11,15], target = 9
Output: [0,1]
Explanation: Because nums[0] + nums[1] == 9, we return [0, 1].

Example 2:

Input: nums = [3,2,4], target = 6
Output: [1,2]

Example 3:

Input: nums = [3,3], target = 6
Output: [0,1]

*/
var twoSum = function (nums, target) {
  let hmap = new Map();

  for (let i = 0; i < nums.length; i++) {
    let rem = target - nums[i];
    if (hmap.has(rem)) {
      return [hmap.get(rem), i];
    } else {
      hmap.set(nums[i], i);
    }
  }
};

console.log(twoSum([2, 7, 11, 15], 13));