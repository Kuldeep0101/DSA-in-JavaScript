//LeetCode 217 => Contains Duplicate

/*
Given an integer array nums, return true if any value appears at least twice in the array, and return false if every element is distinct.
Example:
Input: nums = [1,2,3,1]
Output: true
*/

//Pattern to use => Set() as set in JS only contains the unique values.

var containsDuplicate = function (nums) {
  let set = new Set(nums);
  return set.size !== nums.length;
};
console.log(containsDuplicate([1, 2, 2, 3]));

/* Notes =>

Key Questions to Ask Yourself

"What does Set do automatically?" → Removes duplicates
"What happens to the size?" → Gets smaller if duplicates existed
"How do I detect duplicates were removed?" → Compare sizes
"Is this more efficient than looping?" → Same time complexity, but cleaner code
"When would I prefer the loop approach?" → When I want to stop immediately on first duplicate
"Does this handle edge cases?" → Yes, empty array and single element work fine
*/
