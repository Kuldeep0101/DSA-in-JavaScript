/*
Leetcode 485- Max Consecutive Ones.

Given a binary array nums, return the maximum number of consecutive 1's in the array.

Example 1:

Input: nums = [1,1,0,1,1,1]
Output: 3
Explanation: The first two digits or the last three digits are consecutive 1s. The maximum number of consecutive 1s is 3.

Example 2:

Input: nums = [1,0,1,1,0,1]
Output: 2

*/

//Brute-force Approach-

var findMaxConsecutiveOnes = function (nums) {
  let maxCount = 0;

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] === 1) {
      let currentCount = 0;
      for (let j = i; j < nums.length && nums[j] === 1; j++) {
        currentCount++;
      }
      maxCount = Math.max(maxCount, currentCount);
    }
  }
  return maxCount;
};

const nums = [1, 1, 1, 1, 1, 1];
// console.log(findMaxConsecutiveOnes(nums));

//Better Approach

var findMaxConsecutiveOnes = function (nums2) {
  let sequence = [];
  let currentCount = 0;

  for (let num of nums) {
    if (num === 1) {
      currentCount++;
    } else {
      if (currentCount > 0) {
        sequence.push(currentCount);
        currentCount = 0;
      }
    }
  }
  if (currentCount > 0) sequence.push(currentCount);
  return sequence.length === 0 ? 0 : Math.max(...sequence);
};
const nums2 = [1, 1, 1, 1, 1, 1];
// console.log(findMaxConsecutiveOnes(nums2));


//Optimal Approach
var findMaxConsecutiveOnes = function (nums) {
  let maxCount = 0;
  let currentCount = 0;
  for (let num of nums) {
    if (num === 1) {
      currentCount++;
      maxCount = Math.max(maxCount, currentCount);
    } else {
      currentCount = 0;
    }
  }
  return maxCount
};
console.log(findMaxConsecutiveOnes(nums));