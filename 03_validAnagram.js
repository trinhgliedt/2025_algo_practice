// Problem: Given two strings, return true if they are anagrams of each other.
// What's an anagram? Two words that use the exact same letters with the same frequency.
// Examples:
// Input: s = "anagram", t = "nagaram" → Output: true
// Input: s = "rat", t = "car" → Output: false  
// Input: s = "listen", t = "silent" → Output: true
// Input: s = "a", t = "ab" → Output: false (different lengths)

function isAnagram(str1, str2) {
    const map1 = makeMap(str1);
    const map2 = makeMap(str2);
    if (Object.keys(map1).length !== Object.keys(map2).length) return false;
    for (let char of Object.keys(map1)) {
        if (map1[char] !== map2[char]) return false;
    }
    return true;
}

function makeMap(str) {
    const map = {};
    for (let i = 0; i < str.length; i++) {
        if (map[str[i]] === undefined) {
            map[str[i]] = 1;
        } else {
            map[str[i]] += 1;
        }
    }
    return map;
}

// console.log(isAnagram("anagram", "nagaram"));

function isAnagram1(str1, str2) {
    return str1.split('').sort().join('') === str2.split('').sort().join('')
}

// console.log(isAnagram1("anagram", "nagaram"));


function isAnagram2(str1, str2) {
    if (str1.length !== str2.length) return false;
    const count = {};
    for (let i = 0; i < str1.length; i++) {
        count[str1[i]] = (count[str1[i]] || 0) + 1;
        count[str2[i]] = (count[str2[i]] || 0) - 1;
    }
    return Object.values(count).every(val => val === 0);
}

console.log(isAnagram2("anagram", "nagaram"));