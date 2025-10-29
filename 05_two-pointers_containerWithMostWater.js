// 📝 Problem: Container With Most Water
// You are given an integer array `height` of length n. There are n vertical lines drawn such that the two endpoints of the ith line are (i, 0) and (i, height[i]).
// Find two lines that together with the x-axis form a container, such that the container contains the most water.
// Return the maximum amount of water a container can store.

// Examples:
// Input: height = [1,8,6,2,5,4,8,3,7] → Output: 49
// Explanation: The above vertical lines are represented by array [1,8,6,2,5,4,8,3,7]. 
// In this case, the max area of water (blue section) the container can contain is 49.

// Input: height = [1,1] → Output: 1
// Input: height = [4,3,2,1,4] → Output: 16
// Input: height = [1,2,1] → Output: 2

// 🤔 Think about it:
// - The area between two lines is determined by: width × min(height[left], height[right])
// - Width = right_index - left_index
// - Height = the shorter of the two lines (water would overflow from the shorter side)

// 💡 Two Pointers Approach:
// - Start with widest possible container (left = 0, right = array.length - 1)
// - Calculate current area
// - Move the pointer with the SHORTER height inward (why? think about it!)
// - Keep track of maximum area seen so far

function maxArea(height) {
    let maxWater = 0, l = 0, r = height.length - 1, currentWater;
    while (l < r) {
        currentWater = Math.min(height[r], height[l]) * (r - l);
        maxWater = Math.max(currentWater, maxWater);
        if (height[l] < height[r]) {
            l++;
        } else {
            r--;
        }
        
    }
    return maxWater;
}

// Test cases
console.log(maxArea([1,8,6,2,5,4,8,3,7])); // Expected: 49
console.log(maxArea([1,1])); // Expected: 1  
console.log(maxArea([4,3,2,1,4])); // Expected: 16
console.log(maxArea([1,2,1])); // Expected: 2

// Edge case to test the logic difference:
console.log("Edge case:", maxArea([2,1,8,1,2])); // Expected: 8 (between indices 0 and 4)