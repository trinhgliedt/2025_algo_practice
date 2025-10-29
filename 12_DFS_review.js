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
function dfsRecursive(grid, row, col, visited) {
    // Base cases (stop conditions)
    if (row < 0 || row >= grid.length ||           // Out of bounds
        col < 0 || col >= grid[0].length ||
        visited[row][col] ||                        // Already visited
        grid[row][col] === '0') {                   // Water (not land)
        return;
    }
    
    // Mark as visited
    visited[row][col] = true;
    console.log(`Visiting cell (${row}, ${col}): ${grid[row][col]}`);
    
    // Explore all 4 directions (up, down, left, right)
    dfsRecursive(grid, row - 1, col, visited);  // UP
    dfsRecursive(grid, row + 1, col, visited);  // DOWN  
    dfsRecursive(grid, row, col - 1, visited);  // LEFT
    dfsRecursive(grid, row, col + 1, visited);  // RIGHT
}

// 2. ITERATIVE DFS (Using Stack)
function dfsIterative(grid, startRow, startCol) {
    const stack = [[startRow, startCol]];
    const visited = new Set();
    
    while (stack.length > 0) {
        const [row, col] = stack.pop();  // LIFO - Last In, First Out
        
        // Skip if invalid or already visited
        if (row < 0 || row >= grid.length || 
            col < 0 || col >= grid[0].length ||
            visited.has(`${row},${col}`) ||
            grid[row][col] === '0') {
            continue;
        }
        
        // Mark as visited
        visited.add(`${row},${col}`);
        console.log(`Visiting cell (${row}, ${col}): ${grid[row][col]}`);
        
        // Add neighbors to stack
        stack.push([row - 1, col]);  // UP
        stack.push([row + 1, col]);  // DOWN
        stack.push([row, col - 1]);  // LEFT
        stack.push([row, col + 1]);  // RIGHT
    }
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

console.log("\n--- Recursive DFS from (0,0) ---");
const visited1 = Array(grid.length).fill().map(() => Array(grid[0].length).fill(false));
dfsRecursive(grid, 0, 0, visited1);

console.log("\n--- Iterative DFS from (0,0) ---");
dfsIterative(grid, 0, 0);

// 🎯 When to Use DFS:
console.log("\n=== When to Use DFS ===");
console.log("✅ Finding paths or checking connectivity");
console.log("✅ Topological sorting");
console.log("✅ Detecting cycles");
console.log("✅ Backtracking problems");
console.log("✅ Tree/graph traversal when you want to go deep first");
console.log("");
console.log("⏰ Time Complexity: O(V + E) where V=vertices, E=edges");
console.log("💾 Space Complexity: O(V) for recursion stack/visited set");