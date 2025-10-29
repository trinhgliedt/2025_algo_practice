// Problem: Given an array of numbers and a target, find two numbers that add up to the target.
// Input: nums = [2, 7, 11, 15], target = 9
// Output: [0, 1] (because nums[0] + nums[1] = 2 + 7 = 9)
function twoSum(arr, target) {
    const pastNums = {};
    for (let i = 0; i < arr.length; i++) {
        let numToFind = target - arr[i];
        console.log('i: ', i, ', numToFind: ', numToFind);
        if (pastNums[numToFind] !== undefined) {
            console.log('found a match for', pastNums[numToFind]);
            return [pastNums[numToFind], i];
        } else {
            pastNums[arr[i]] = i;
            console.log('adding', arr[i], 'at index', i, 'to pastNums');
        }
    }
    return [];
}

// [2, 7, 11, 15]
// i === 0, arr[i] === 2, numToFind = 9 - 2 = 7; pastNums = {2: 0};
// i === 1, arr[i] === 7, numToFind = 9 - 7 = 2, pastNums[7] exists, return [0, 1];
console.log(twoSum([2, 7, 11, 15], 9));