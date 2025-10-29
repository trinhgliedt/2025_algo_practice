// 📝 Problem: Trapping Rain Water
// Given n non-negative integers representing an elevation map where the width of each bar is 1, 
// compute how much water it can trap after raining.

// Examples:
// Input: height = [0,1,0,2,1,0,1,3,2,1,2,1] → Output: 6
// Explanation: The above elevation map (black section) is represented by array [0,1,0,2,1,0,1,3,2,1,2,1]. 
// In this case, 6 units of rain water (blue section) are being trapped.

// Input: height = [4,2,0,3,2,5] → Output: 9
// Input: height = [3,0,2,0,4] → Output: 7
// Input: height = [0,1,0,2,1,0,1,3,2,1,2,1] → Output: 6

// 🤔 Key Insight:
// At any position i, the water level is determined by:
// min(max_height_to_left, max_height_to_right) - height[i]

// But only if that value is positive (otherwise no water can be trapped)

// 💡 Two Pointers Approach:
// Use two pointers moving inward, keeping track of the maximum heights seen so far from each side

function trap(height) {
    // Your solution here!
    // Think about how this is similar to but different from Container With Most Water
    // two pointers, one left and one right to keep track of max left and max right
    let l = 0, r = height.length - 1, maxLeft = height[0], maxRight = height[height.length - 1], totalWater = 0;
    while (l < r) {
        let currentWater = 0;
        if (height[l] < height[r]) {
            if (height[l] < maxLeft) {
                currentWater = maxLeft - height[l];
                totalWater += currentWater;
            } else {
                maxLeft = height[l];
            }
            l++;
        } else {
            if (height[r] < maxRight) {
                currentWater = maxRight - height[r];
                totalWater += currentWater;
            } else {
                maxRight = height[r];
            }
            r--;
        }
    }
    return totalWater;
}

// Test cases
console.log(trap([0,1,0,2,1,0,1,3,2,1,2,1])); // Expected: 6
console.log(trap([4,2,0,3,2,5])); // Expected: 9  
console.log(trap([3,0,2,0,4])); // Expected: 7