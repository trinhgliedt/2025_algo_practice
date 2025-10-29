// 🏝️ Problem: Number of Closed Islands
// Given a 2D grid consists of 0s (land) and 1s (water), an island is a maximal 4-directionally 
// connected group of 0s and a closed island is an island totally (all left, top, right, bottom) 
// surrounded by 1s.
// Return the number of closed islands.

// Examples:
// Input: grid = [
//   [1,1,1,1,1,1,1,0],
//   [1,0,0,0,0,1,1,0],
//   [1,0,1,0,1,1,1,0],
//   [1,0,0,0,0,1,0,1],
//   [1,1,1,1,1,1,1,0]
// ]
// Output: 2
// Explanation: Islands in grey are closed because they are completely surrounded by water (1s).

// Input: grid = [
//   [0,0,1,0,0],
//   [0,1,0,1,0],
//   [0,1,1,1,0],
//   [0,0,0,0,0]
// ]
// Output: 1

// Input: grid = [
//   [1,1,1,1,1,1,1],
//   [1,0,0,0,0,0,1],
//   [1,0,1,1,1,0,1],
//   [1,0,1,0,1,0,1],
//   [1,0,1,1,1,0,1],
//   [1,0,0,0,0,0,1],
//   [1,1,1,1,1,1,1]
// ]
// Output: 2

// 🤔 Key Insights:
// - Note: Land is 0, Water is 1 (opposite of previous problems!)
// - A "closed island" means the island doesn't touch the border
// - If an island touches any border (edges of the grid), it's NOT closed
// - Only count islands that are completely surrounded by water

// 💡 Approach Ideas:
// 1. Any island touching the border is "open" - eliminate these first
// 2. Then count remaining islands using standard island counting
// 
// OR
//
// 1. For each island found, check if it touches borders during DFS
// 2. Only count it if it never touches borders

function closedIsland(grid) {
    // Your solution here!
    // Think: How do you identify islands that touch the border?
    // Hint: What happens if you "flood" all border-connected land first?
    // flooing the islands
    // first row: r = 0, last row: r = grid.length - 1
    // first col: c = 0, last col: c = grid.length[0] - 1
    for (let r = 0; r < grid.length; r++) {
        for (let c = 0; c < grid[0].length; c++) {
            if ((r === 0 || r === grid.length - 1 ||
                c === 0 || c === grid[0].length - 1) &&
                 grid[r][c] === 0) {
                    dfsMarkOpen(grid, r, c);
            }
        }
    }
    return countClosedIslands(grid);
}

const directions = [[-1,0],[0,1],[1,0],[0,-1]];
// Helper function ideas:
function dfsMarkOpen(grid, row, col) {
    // Mark all land connected to borders as "open"
    // How do you mark them? Change 0 to what?
    if (row < 0 || row >= grid.length ||
        col < 0 || col >= grid[0].length ||
        grid[row][col] === "open" ||
        grid[row][col] === 1) return;
    grid[row][col] = "open";
    for (const direction of directions) {
        dfsMarkOpen(grid, row + direction[0], col + direction[1]);
    }
}

function countClosedIslands(grid) {
    // After marking open islands, count remaining closed ones
    // Same pattern as regular island counting
    let islandCount = 0;
    const visited = new Set();
    for (let r = 0; r < grid.length; r++) {
        for (let c = 0; c < grid[0].length; c++) {
            if (grid[r][c] === 0 && !visited.has(`${r},${c}`)) {
                islandCount += 1;
                const stack = [[r, c]];
                while (stack.length > 0) {
                    const [row, col] = stack.pop();

                    if (row < 0 || row >= grid.length ||
                        col < 0 || col >= grid[0].length ||
                        visited.has(`${row},${col}`) ||
                        grid[row][col] !== 0) continue;
                    visited.add(`${row},${col}`);
                    // You're missing this part:
                    for (const direction of directions) {
                        stack.push([row + direction[0], col + direction[1]]);
                    }
                }
            }
        }
    }
    return islandCount;
}

// Test cases
console.log(closedIsland([
  [1,1,1,1,1,1,1,0],
  [1,0,0,0,0,1,1,0],
  [1,0,1,0,1,1,1,0],
  [1,0,0,0,0,1,0,1],
  [1,1,1,1,1,1,1,0]
])); // Expected: 2

console.log(closedIsland([
  [0,0,1,0,0],
  [0,1,0,1,0],
  [0,1,1,1,0],
  [0,0,0,0,0]
])); // Expected: 1

console.log(closedIsland([
  [1,1,1,1,1,1,1],
  [1,0,0,0,0,0,1],
  [1,0,1,1,1,0,1],
  [1,0,1,0,1,0,1],
  [1,0,1,1,1,0,1],
  [1,0,0,0,0,0,1],
  [1,1,1,1,1,1,1]
])); // Expected: 2

console.log(closedIsland([
  [0,0,1,1,0,1,0,0,1,0],
  [1,1,0,1,1,0,1,1,1,0],
  [1,0,1,1,1,0,0,1,1,0],
  [0,1,1,0,0,0,0,1,0,1],
  [0,0,0,0,0,0,1,1,1,0],
  [0,1,0,1,0,1,0,1,1,1],
  [0,0,1,0,0,1,1,0,0,1],
  [1,0,1,1,0,0,0,1,1,0],
  [1,1,1,1,0,0,0,1,1,0],
  [0,1,1,0,0,0,1,1,0,0]
])); // Expected: 5

// 🎯 Key Questions to Think About:
// 1. How do you detect if an island touches the border?
// 2. What's an efficient way to eliminate border-touching islands?
// 3. After elimination, how do you count the remaining closed islands?
// 4. Remember: 0 = land, 1 = water (opposite of before!)