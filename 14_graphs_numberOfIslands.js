// 📝 Problem: Number of Islands
// Given an m x n 2D binary grid which represents a map of '1's (land) and '0's (water), 
// return the number of islands.
// An island is surrounded by water and is formed by connecting adjacent lands horizontally or vertically. 
// You may assume all four edges of the grid are all surrounded by water.

// Examples:
// Input: grid = [
//   ["1","1","1","1","0"],
//   ["1","1","0","1","0"],
//   ["1","1","0","0","0"],
//   ["0","0","0","0","0"]
// ]
// Output: 1

// Input: grid = [
//   ["1","1","0","0","0"],
//   ["1","1","0","0","0"],
//   ["0","0","1","0","0"],
//   ["0","0","0","1","1"]
// ]
// Output: 3

// 🤔 Key Insights:
// - Each '1' is part of an island
// - Connected '1's (horizontally/vertically adjacent) form the same island
// - We need to count separate island groups
// - Once we visit a '1', we need to mark all connected '1's as visited

// 💡 Approach (DFS - Depth First Search):
// 1. Scan through each cell in the grid
// 2. When we find a '1' that hasn't been visited:
//    - Increment island count
//    - Use DFS to mark all connected '1's as visited
// 3. Continue until we've scanned the entire grid

function numIslands(grid) {
    // Your solution here!
    // Hint: Use DFS to explore each island completely when you find one
    let islandCount = 0;
    const directions = [[-1,0],[0,1],[1,0],[0,-1]];
    const visited = new Set();
    
    for (let r = 0; r < grid.length; r++) {
      for (let c = 0; c < grid[0].length; c++) {
        if (grid[r][c] === "1" && !visited.has(`${r},${c}`)) {
          islandCount += 1;
           const stack = [[r, c]];
          while (stack.length > 0) {
            const [row, col] = stack.pop();

            if (row < 0 || row >= grid.length ||
                col < 0 || col >= grid[0].length ||
                visited.has(`${row},${col}`) ||
                grid[row][col] === "0") continue;

            visited.add(`${row},${col}`);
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
console.log(numIslands([
  ["1","1","1","1","0"],
  ["1","1","0","1","0"],
  ["1","1","0","0","0"],
  ["0","0","0","0","0"]
])); // Expected: 1

console.log(numIslands([
  ["1","1","0","0","0"],
  ["1","1","0","0","0"],
  ["0","0","1","0","0"],
  ["0","0","0","1","1"]
])); // Expected: 3

console.log(numIslands([
  ["1","0","1"],
  ["0","1","0"],
  ["1","0","1"]
])); // Expected: 5

console.log(numIslands([
  ["0","0","0"],
  ["0","0","0"]
])); // Expected: 0