// Problem: Given an array, return true if any value appears at least twice.
// Examples:
// Input: [1, 2, 3, 1] → Output: true (1 appears twice)
// Input: [1, 2, 3, 4] → Output: false (all unique)
// Input: [1, 1, 1, 3, 3, 4, 3, 2, 4, 2] → Output: true

function containsDup(arr) {
    const seen = {};
    for (let i = 0; i < arr.length; i++) {
        if (seen[arr[i]] === true) {
            return true;
        } else {
            seen[arr[i]] = true;
        }
    }
    return false;
}

console.log(containsDup([1, 2, 3, 1]));