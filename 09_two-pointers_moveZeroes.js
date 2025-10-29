// 📝 Problem: Move Zeroes
// Given an integer array nums, move all 0's to the end of it while maintaining 
// the relative order of the non-zero elements.
// Note: You must do this in-place without making a copy of the array.

// Examples:
// Input: nums = [0,1,0,3,12] → Output: [1,3,12,0,0]
// Input: nums = [0] → Output: [0]
// Input: nums = [0,0,1] → Output: [1,0,0]
// Input: nums = [1,2,3] → Output: [1,2,3]

// 🤔 Key Insights:
// - Similar to "Remove Duplicates" but instead of removing, we're moving
// - Use two pointers: one for non-zero elements, one for scanning
// - After placing all non-zeros, fill remaining positions with zeros

// 💡 Approach:
// - Use slow/fast pointers like in Remove Duplicates
// - Copy non-zero elements to the front
// - Fill remaining positions with zeros

function moveZeroes(nums) {
    // Your solution here!
    // Hint: Very similar to Remove Duplicates, but collect non-zero elements instead
    if (nums.length < 2) return nums;
    let slow = 0;
    for (let fast = 0; fast < nums.length; fast++) {
        // console.log('fast:', fast, 'nums[slow]', nums[slow], 'nums[fast]', nums[fast]);
        if (nums[fast] !== 0) {
            nums[slow] = nums[fast];
            slow++;
            // console.log('changing', nums[slow], 'to', nums[fast]);
            // console.log(nums);
        }
    }
    while (slow < nums.length) {
        nums[slow] = 0;
        slow++;
    }
    return nums;
}
//[0,1,0,3,12]
// [1,1,0,3,12]

// Test cases
let test1 = [0,1,0,3,12];
moveZeroes(test1);
console.log("Test 1:", test1); // Expected: [1,3,12,0,0]

let test2 = [0];
moveZeroes(test2);
console.log("Test 2:", test2); // Expected: [0]

let test3 = [0,0,1];
moveZeroes(test3);
console.log("Test 3:", test3); // Expected: [1,0,0]

let test4 = [1,2,3];
moveZeroes(test4);
console.log("Test 4:", test4); // Expected: [1,2,3]

let test5 = [1,0,2,0,3,0,4];
moveZeroes(test5);
console.log("Test 5:", test5); // Expected: [1,2,3,4,0,0,0]