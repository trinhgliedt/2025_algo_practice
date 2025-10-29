// 📝 Problem: Two Sum II - Input Array Is Sorted
// Given a 1-indexed array of integers numbers that is already sorted in non-decreasing order, 
// find two numbers such that they add up to a specific target number. 
// Let these two numbers be numbers[index1] and numbers[index2] where 1 <= index1 < index2 <= numbers.length.
// Return the indices of the two numbers, index1 and index2, added by one as an integer array [index1, index2] of length 2.

// Examples:
// Input: numbers = [2,7,11,15], target = 9 → Output: [1,2]
// Explanation: The sum of 2 and 7 is 9. Therefore, index1 = 1, index2 = 2. We return [1, 2].

// Input: numbers = [2,3,4], target = 6 → Output: [1,3]
// Input: numbers = [-1,0], target = -1 → Output: [1,2]

// 🤔 Key Insights:
// - Array is SORTED - this is the key that enables Two Pointers!
// - Similar to Container With Most Water pointer movement logic
// - If sum is too small → move left pointer right (get larger numbers)
// - If sum is too large → move right pointer left (get smaller numbers)
// - Return 1-indexed positions (not 0-indexed)

// 💡 Approach:
// - Use two pointers from opposite ends
// - Calculate sum and compare with target
// - Move pointers based on comparison
// - Much more efficient than nested loops!

function twoSum(numbers, target) {
    // Your solution here!
    // Remember: return 1-indexed positions [index1, index2]
    let l = 0, r = numbers.length - 1;
    while (l < r) {
        const sum = numbers[l] + numbers[r];
        if (sum === target) {
            return [l+1, r+1];
        } else if (sum < target) {
            l++;
        } else {
            r--;
        }
    }
    return [];
}

// Test cases
console.log(twoSum([2,7,11,15], 9));     // Expected: [1,2]
console.log(twoSum([2,3,4], 6));         // Expected: [1,3]  
console.log(twoSum([-1,0], -1));         // Expected: [1,2]
console.log(twoSum([1,2,3,4,4,9,56,90], 8)); // Expected: [4,5] (4+4=8)
console.log(twoSum([5,25,75], 100));     // Expected: [2,3] (25+75=100)