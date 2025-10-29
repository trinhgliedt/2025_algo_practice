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
    const directions = [[-1,0],[0,1],[1,0],[0,-1]];
    for (let r = 0; r < grid.length; r++ ) {
        for (let c = 0; c < grid[0].length; c++) {
          // console.log('grid[r][c]', grid[r][c] === 1 && !visited.has(`${r},${c}`));
          let islandSize = 0;
          if (grid[r][c] === 1 && !visited.has(`${r},${c}`)) {
              const stack = [[r,c]];
              // console.log(stack);
               while (stack.length > 0) {
                const [row, col] = stack.pop();
                if (row < 0 || row >= grid.length ||
                    col < 0 || col >= grid[0].length ||
                    visited.has(`${row},${col}`) ||
                    grid[row][col] !== 1
                ) continue;

                visited.add(`${row},${col}`);
                islandSize += 1;
                // console.log(row, col, islandSize);
                for (const direction of directions) {
                    stack.push([row + direction[0], col + direction[1]]);
                }
               }
            }
            maxArea = Math.max(islandSize, maxArea);
        }
    }
    return maxArea;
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