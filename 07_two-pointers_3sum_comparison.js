// Standard Two Pointers 3Sum Solution

function threeSumStandard(nums) {
    nums.sort(); // Sort first: [-4, -1, -1, 0, 1, 2]
    const result = [];
    
    for (let i = 0; i < nums.length - 2; i++) {
        // Skip duplicate values for the first element
        if (i > 0 && nums[i] === nums[i - 1]) continue;
        
        let left = i + 1;           // Start after current element
        let right = nums.length - 1; // Start from end
        
        while (left < right) {
            const sum = nums[i] + nums[left] + nums[right];
            
            if (sum === 0) {
                // Found a triplet!
                result.push([nums[i], nums[left], nums[right]]);
                
                // Skip duplicates for left pointer
                while (left < right && nums[left] === nums[left + 1]) left++;
                // Skip duplicates for right pointer  
                while (left < right && nums[right] === nums[right - 1]) right--;
                
                // Move both pointers
                left++;
                right--;
            } else if (sum < 0) {
                // Sum too small, need larger numbers
                left++;
            } else {
                // Sum too large, need smaller numbers
                right--;
            }
        }
    }
    
    return result;
}

// Your original solution (for comparison)
function threeSumYours(nums) {
    nums.sort();
    let l = 0, r = nums.length - 1, runWhileLoop = true, result = [], stringResult = [];
    for (let i = 0; i < nums.length; i++) {
        l = 0;
        r = nums.length - 1;
        runWhileLoop = true;
        const target = -nums[i];
        while (l < r && runWhileLoop) {
            if (l === i) l++;
            if (r === i) r--;
            const rightTarget = target - nums[l];
            if (nums[r] === rightTarget) {
                const match = [nums[i], nums[l], nums[r]].sort();
                const matchStr = match.join('');
                if (!stringResult.includes(matchStr)) {
                    stringResult.push(matchStr);
                    result.push(match);
                }
                runWhileLoop = false;
            } else {
                r--;
            }
        }
    }
    return result;
}

// Test both approaches
const testCases = [
    [-1,0,1,2,-1,-4],
    [0,1,1],
    [0,0,0],
    [-2,0,1,1,2]
];

console.log("Comparing Standard vs Your Approach:");
testCases.forEach((test, i) => {
    console.log(`\nTest ${i+1}: [${test.join(',')}]`);
    const standard = threeSumStandard([...test]);
    const yours = threeSumYours([...test]);
    console.log(`Standard: ${JSON.stringify(standard)}`);
    console.log(`Yours:    ${JSON.stringify(yours)}`);
    console.log(`Match: ${JSON.stringify(standard) === JSON.stringify(yours)}`);
});