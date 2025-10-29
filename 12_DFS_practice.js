// 🔍 DFS (Depth-First Search) Review
// DFS explores as FAR as possible along each branch before backtracking

// 🧠 Key Concepts:
// - Goes DEEP first, then comes back
// - Uses a STACK (or recursion which uses the call stack)
// - Like exploring a maze by always going straight until you hit a dead end

// 📊 Visual Example:
//     1
//   /   \
//  2     3
// / \   /
//4   5 6
//
// DFS traversal order: 1 → 2 → 4 → 5 → 3 → 6
// (Goes deep: 1→2→4, backtracks to 2, goes to 5, backtracks to 1, goes to 3→6)

// 🔧 Two Ways to Implement DFS:

// 1. RECURSIVE DFS (Most Common)
function dfsRecursive(grid, row, col, visited, values) {
    if (row < 0 || row >= grid.length || col < 0 || col >= grid[0].length || visited[row][col]) return;

    const directions = [[-1,0],[0,1],[1,0],[0,-1]];
    
    visited[row][col] = true;
    // console.log(`Visiting cell (${row}, ${col}): ${grid[row][col]}`);
    values.push(grid[row][col]);
    for (const direction of directions) {
        dfsRecursive(grid, row + direction[0], col + direction[1], visited, values);
    }
    return values;
}

// 2. ITERATIVE DFS (Using Stack)
function dfsIterative(grid, startRow, startCol) {
    const stack = [[startRow, startCol]];
    const values = [];
    const directions = [[-1,0],[0,1],[1,0],[0,-1]];
    const visited = new Set();

    while (stack.length > 0) {
        const [row, col] = stack.pop();

        if (row < 0 || row >= grid.length ||
            col < 0 || col >= grid[0].length ||
            visited.has(`${row},${col}`)
        ) continue;

        visited.add(`${row},${col}`);
        values.push(grid[row][col]);

        for (const direction of directions) {
            stack.push([row + direction[0], col + direction[1]]);
        }
    }
    return values;
}

// 📋 Example Usage:
console.log("=== DFS Example ===");
const grid = [
    ["1", "1", "0"],
    ["0", "1", "0"],
    ["0", "0", "1"]
];

console.log("Grid:");
grid.forEach((row, i) => console.log(`Row ${i}: [${row.join(', ')}]`));

// console.log("\n--- Recursive DFS from (0,0) ---");
// const visited1 = Array(grid.length).fill().map(() => Array(grid[0].length).fill(false));
// const values = []
// console.log(dfsRecursive(grid, 0, 0, visited1, values));

console.log("\n--- Iterative DFS from (0,0) ---");
console.log(dfsIterative(grid, 0, 0));

// 🎯 When to Use DFS:
// console.log("\n=== When to Use DFS ===");
// console.log("✅ Finding paths or checking connectivity");
// console.log("✅ Topological sorting");
// console.log("✅ Detecting cycles");
// console.log("✅ Backtracking problems");
// console.log("✅ Tree/graph traversal when you want to go deep first");
// console.log("");
// console.log("⏰ Time Complexity: O(V + E) where V=vertices, E=edges");
// console.log("💾 Space Complexity: O(V) for recursion stack/visited set");