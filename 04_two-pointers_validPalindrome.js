// Core Idea: Use two pointers moving through the data in a coordinated way.
// When to use:

// Sorted arrays
// Finding pairs with a specific property
// Palindromes
// Removing duplicates in-place


// 📝 Problem: Valid Palindrome
// Problem: Given a string, return true if it's a palindrome (reads the same forward and backward), considering only alphanumeric characters and ignoring case.

// Examples:
// Input: "A man, a plan, a canal: Panama" → Output: true
// Input: "race a car" → Output: false
// Input: "Was it a car or a cat I saw?" → Output: true
// Input: "" → Output: true (empty string is palindrome)

function validPalindrome(str) {
    let l = 0, r = str.length - 1;
    while (l <= r) {
        // Add boundary checks to prevent going out of bounds
        while (l < r && !isAlphaNumeric(str[l])) {
            l++;
        }
        while (l < r && !isAlphaNumeric(str[r])) {
            r--;
        }
        if (str[l].toLowerCase() === str[r].toLowerCase()) {
            l++;
            r--;
        } else {
            return false;
        }
    }
    return true;
}
function isAlphaNumeric(char) {
    // Guard against undefined/null - much safer!
    return char && /^[a-zA-Z0-9]$/.test(char);
}
console.log(validPalindrome("A man, a plan, a canal: Panama"));
console.log(validPalindrome("race a car"));
console.log(validPalindrome("Was it a car or a cat I saw?"));
console.log(validPalindrome(""));

// Edge case tests:
console.log("Edge case - only symbols:", validPalindrome("!@#$%"));
console.log("Edge case - single char:", validPalindrome("a"));
console.log("Edge case - symbols only at start:", validPalindrome("!!!aba"));