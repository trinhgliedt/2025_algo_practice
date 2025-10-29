// Standard Container With Most Water Solution
// (without tracking maxLeft/maxRight)

function maxAreaStandard(height) {
    let left = 0, right = height.length - 1;
    let maxWater = 0;
    
    while (left < right) {
        // Calculate current container area using CURRENT heights at pointers
        let currentWater = Math.min(height[left], height[right]) * (right - left);
        maxWater = Math.max(maxWater, currentWater);
        
        // Move the pointer with the shorter height
        if (height[left] <= height[right]) {
            left++;
        } else {
            right--;
        }
    }
    
    return maxWater;
}

// Your approach (for comparison)
function maxAreaYourWay(height) {
    let l = 0, r = height.length - 1;
    let maxLeft = height[l], maxRight = height[r], maxWater = Math.min(maxRight, maxLeft)*(r-l);
    while (l < r) {
        let water;
        if (height[l] <= height[r]) {
            l++;
            maxLeft = Math.max(height[l], maxLeft);
        } else if (height[l] > height[r]) {
            r--;
            maxRight = Math.max(height[r], maxRight);
        }
        water = Math.min(maxRight, maxLeft)*(r-l);
        maxWater = Math.max(water, maxWater);
    }
    return maxWater;
}

// Test both approaches
const testCases = [
    [1,8,6,2,5,4,8,3,7],
    [1,1],
    [4,3,2,1,4],
    [1,2,1],
    [2,1,8,1,2]
];

console.log("Standard vs Your Approach:");
testCases.forEach((test, i) => {
    const standard = maxAreaStandard(test);
    const yours = maxAreaYourWay(test);
    console.log(`Test ${i+1}: [${test.join(',')}]`);
    console.log(`  Standard: ${standard}, Yours: ${yours}, Match: ${standard === yours}`);
});