// 📏 Problem: Max Area of Island
// You are given an m x n binary matrix grid. An island is a group of 1's (representing land) 
// connected 4-directionally (horizontal or vertical). You may assume all four edges of the grid are surrounded by water.
// The area of an island is the number of cells with a value 1 in the island.
// Return the maximum area of an island in grid. If there is no island, return 0.

// Examples:
// Input: grid = [
//   [1,1,0,0,0],
//   [1,1,0,0,0],
//   [0,0,0,1,1],
//   [0,0,0,1,1]
// ]
// Output: 4 (the largest island has 4 cells)

// Input: grid = [
//   [0,0,1,0,0,0,0,1,0,0,0,0,0],
//   [0,0,0,0,0,0,0,1,1,1,0,0,0],
//   [0,1,1,0,1,0,0,0,0,0,0,0,0],
//   [0,1,0,0,1,1,0,0,1,0,1,0,0],
//   [0,1,0,0,1,1,0,0,1,1,1,0,0],
//   [0,0,0,0,0,0,0,0,0,0,1,0,0],
//   [0,0,0,0,0,0,0,1,1,1,0,0,0],
//   [0,0,0,0,0,0,0,1,1,0,0,0,0]
// ]
// Output: 6

// 🤔 Key Insights:
// - Same pattern as Number of Islands!
// - Instead of counting islands, track the SIZE of each island
// - Return the MAXIMUM size found
// - Each DFS/BFS call should return the area of the island it explores

// 💡 Approach:
// 1. Scan through each cell in the grid (same as before)
// 2. When you find a '1' that hasn't been visited:
//    - Use DFS to explore the island and COUNT the cells
//    - Track the maximum area seen so far
// 3. Return the maximum area

function maxAreaOfIsland(grid) {
    // Your solution here!
    // Hint: Very similar to numIslands, but track area instead of count
    
    let maxArea = 0;
    const visited = new Set();
    for (let r = 0; r < grid.length; r++ ) {
        for (let c = 0; c < grid[0].length; c++) {
            // console.log('grid[r][c]', grid[r][c] === 1 && !visited.has(`${r},${c}`));
            if (grid[r][c] === 1 && !visited.has(`${r},${c}`)) {
                maxArea = Math.max(dfsGetArea(grid, r, c, visited), maxArea);
                // console.log(dfsGetArea(grid, r, c, visited));
            }
        }
    }
    return maxArea;
}

// Helper function idea (you can use iterative or recursive):
function dfsGetArea(grid, row, col, visited) {
    if (row < 0 || row >= grid.length ||
        col < 0 || col >= grid[0].length ||
        visited.has(`${row},${col}`) ||
        grid[row][col] !== 1
    ) return 0;
    const directions = [[-1,0],[0,1],[1,0],[0,-1]];

    visited.add(`${row},${col}`);
    let islandSize = 1;
    // console.log(row, col, visited, islandSize, maxArea, Math.max(islandSize, maxArea));
    for (const direction of directions) {
        islandSize += dfsGetArea(grid, row + direction[0], col + direction[1], visited);
    }
    // console.log(islandSize);
    return islandSize;
}

// Test cases
console.log(maxAreaOfIsland([
  [1,1,0,0,0],
  [1,1,0,0,0],
  [0,0,0,1,1],
  [0,0,0,1,1]
])); // Expected: 4

console.log(maxAreaOfIsland([
  [0,0,1,0,0,0,0,1,0,0,0,0,0],
  [0,0,0,0,0,0,0,1,1,1,0,0,0],
  [0,1,1,0,1,0,0,0,0,0,0,0,0],
  [0,1,0,0,1,1,0,0,1,0,1,0,0],
  [0,1,0,0,1,1,0,0,1,1,1,0,0],
  [0,0,0,0,0,0,0,0,0,0,1,0,0],
  [0,0,0,0,0,0,0,1,1,1,0,0,0],
  [0,0,0,0,0,0,0,1,1,0,0,0,0]
])); // Expected: 6

console.log(maxAreaOfIsland([
  [0,0,0,0,0,0,0,0]
])); // Expected: 0

// 🎯 Think about:
// - How is this different from counting islands?
// - What should your DFS function return?
// - How do you track the maximum area?