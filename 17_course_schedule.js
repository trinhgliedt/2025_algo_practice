// 📚 Problem: Course Schedule
// There are a total of numCourses courses you have to take, labeled from 0 to numCourses - 1. 
// You are given an array prerequisites where prerequisites[i] = [ai, bi] indicates that you 
// must take course bi first if you want to take course ai.
// Return true if you can finish all courses. Otherwise, return false.

// Examples:
// Input: numCourses = 2, prerequisites = [[1,0]]
// Output: true
// Explanation: There are a total of 2 courses to take. 
// To take course 1 you should have finished course 0. So it is possible.

// Input: numCourses = 2, prerequisites = [[1,0],[0,1]]
// Output: false
// Explanation: There are a total of 2 courses to take. 
// To take course 1 you should have finished course 0, and to take course 0 you 
// should also have finished course 1. So it is impossible.

// Input: numCourses = 4, prerequisites = [[1,0],[2,0],[3,1],[3,2]]
// Output: true
// Explanation: There are a total of 4 courses to take.
// To take course 3 you should have finished both courses 1 and 2. 
// Both courses 1 and 2 should be finished after you finished course 0.

// Input: numCourses = 3, prerequisites = [[0,1],[0,2],[1,2]]
// Output: true

function canFinish(numCourses, prerequisites) {
    // Your solution here!
    // cirle: when end point of node b is the beginning of node a
    //    and when end point of node a is the beginning of node b
    // circle can be over more than one nodes
    // [[1,0], [2,1], [0,2]]
    //The cycle: 0 → 1 → 2 → 0 ↻
    // [[1,0], [2,1], [3,2], [0,3]]
    // The cycle: 0 → 1 → 2 → 3 → 0 ↻
    if (prerequisites.length === 1) return true;
    const maps = {};
    for (const item of prerequisites) {
        const [mainCourse, preRequisite] = item;
        maps[mainCourse] = maps[mainCourse] ? [...maps[mainCourse], preRequisite.toString()] : [preRequisite.toString()];
    }
    for (let course in maps) {
        const path = new Set();
        const hasCircle = dfsFindPath(maps, course, path);
        if (hasCircle === true) return false;
    }
    return true;
}

function dfsFindPath(maps, course, path) {
    if (path.has(course)) return true;
    path.add(course.toString());
    if (maps[course] !== undefined) {
        for (let i = 0; i < maps[course].length; i++) {
            return dfsFindPath(maps, maps[course][i], path);
        }
    }
    return false;
}

// Test cases
console.log(canFinish(2, [[1,0]])); // Expected: true
console.log(canFinish(2, [[1,0],[0,1]])); // Expected: false
console.log(canFinish(4, [[1,0],[2,0],[3,1],[3,2]])); // Expected: true
console.log(canFinish(4, [[1,0], [2,1], [3,2], [0,3]])); // Expected: false
console.log(canFinish(3, [[0,1],[0,2],[1,2]])); // Expected: true
