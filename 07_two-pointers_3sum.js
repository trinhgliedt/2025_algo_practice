// 📝 Problem: 3Sum
// Given an integer array nums, return all the triplets [nums[i], nums[j], nums[k]] such that:
// - i != j, i != k, and j != k
// - nums[i] + nums[j] + nums[k] == 0
// The solution set must not contain duplicate triplets.

// Examples:
// Input: nums = [-1,0,1,2,-1,-4] → Output: [[-1,-1,2],[-1,0,1]]
// Explanation: 
// nums[0] + nums[1] + nums[2] = (-1) + 0 + 1 = 0.
// nums[1] + nums[2] + nums[4] = 0 + 1 + (-1) = 0.
// nums[0] + nums[3] + nums[4] = (-1) + 2 + (-1) = 0.
// The distinct triplets are [-1,0,1] and [-1,-1,2].

// Input: nums = [0,1,1] → Output: []
// Input: nums = [0,0,0] → Output: [[0,0,0]]

// 🤔 Key Insights:
// 1. Sort the array first (this enables Two Pointers technique)
// 2. For each element, use Two Pointers to find pairs that sum to the negative of that element
// 3. Skip duplicates to avoid duplicate triplets

// 💡 Approach:
// 1. Sort the array
// 2. Iterate through each element as the "first" element of the triplet
// 3. Use Two Pointers (left/right) to find the other two elements
// 4. Handle duplicates carefully

function threeSum(nums) {
    nums.sort();
    let result = [];
    for (let i = 0; i < nums.length; i++) {
        if (i > 0 && nums[i] === nums[i - 1]) continue;
        let l = i + 1, r = nums.length - 1;
        // console.log('i', i);
        while (l < r) {
            const target = -nums[i];
            const sum = nums[l] + nums[r];
            if (sum === target) {
                result.push([nums[i], nums[l], nums[r]]);
                // console.log([nums[i], nums[l], nums[r]]);
                while (l < r && nums[l] === nums[l+1]) l++;
                while (l < r && nums[r] === nums[r-1]) r--;
                l++;
                r--;
            } else if (sum < target) {
                l++;
                // console.log('l was increased to', l);
            } else {
                r--;
                // console.log('r was reduced to', r);
            }
        }
    }
    return result;
}

// Test cases
console.log(threeSum([-1,0,1,2,-1,-4])); // Expected: [[-1,-1,2],[-1,0,1]]
console.log(threeSum([0,1,1])); // Expected: []
console.log(threeSum([0,0,0])); // Expected: [[0,0,0]]