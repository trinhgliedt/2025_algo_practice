// 📝 Problem: Remove Duplicates from Sorted Array
// Given an integer array nums sorted in non-decreasing order, remove the duplicates in-place 
// such that each unique element appears only once. The relative order of the elements should be kept the same.
// Return k after placing the final result in the first k slots of nums.

// Examples:
// Input: nums = [1,1,2] → Output: 2, nums = [1,2,_]
// Explanation: Your function should return k = 2, with the first two elements of nums being 1 and 2 respectively.
// It does not matter what you leave beyond the returned k.

// Input: nums = [0,0,1,1,1,2,2,3,3,4] → Output: 5, nums = [0,1,2,3,4,_,_,_,_,_]

// 🤔 Key Insights:
// - Array is already sorted, so duplicates are adjacent
// - Need to modify array in-place (can't create new array)
// - Use two pointers: one for reading, one for writing unique elements

function removeDuplicates(nums) {
    // Your solution here!
    // Hint: Use two pointers - one slow (write position), one fast (read position)
    let slow = 0;
    for (let fast = 1; fast < nums.length; fast++) {
        if (nums[fast] !== nums[fast - 1]) {
            nums[slow] = nums[fast];
            slow++;
        }
    }
    return slow + 1;
}

console.log(removeDuplicates([0,0,1,1,1,2,2,3,3,4]));
// Test cases
let test1 = [1,1,2];
let k1 = removeDuplicates(test1);
console.log(`k=${k1}, nums=[${test1.slice(0, k1).join(',')}]`); // Expected: k=2, nums=[1,2]

let test2 = [0,0,1,1,1,2,2,3,3,4];
let k2 = removeDuplicates(test2);
console.log(`k=${k2}, nums=[${test2.slice(0, k2).join(',')}]`); // Expected: k=5, nums=[0,1,2,3,4]

let test3 = [1,2,3,4,5];
let k3 = removeDuplicates(test3);
console.log(`k=${k3}, nums=[${test3.slice(0, k3).join(',')}]`); // Expected: k=5, nums=[1,2,3,4,5]