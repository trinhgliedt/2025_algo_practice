// 🌊 BFS: Connected Component vs Full Matrix Traversal

console.log("=== Understanding the Difference ===\n");

// 1. BFS for CONNECTED COMPONENT (what we had)
function bfsConnectedComponent(grid, startRow, startCol) {
    const directions = [[-1, 0], [0, 1], [1, 0], [0, -1]];
    const visited = new Array(grid.length)
        .fill(0)
        .map(() => new Array(grid[0].length).fill(false));
    
    const queue = [[startRow, startCol]];
    const values = [];
    
    while (queue.length) {
        const [row, col] = queue.shift();
        
        if (row < 0 || row >= grid.length || 
            col < 0 || col >= grid[0].length ||
            visited[row][col] ||
            grid[row][col] === '0') {  // Stops at water!
            continue;
        }
        
        visited[row][col] = true;
        values.push(grid[row][col]);
        console.log(`Connected: Visiting (${row}, ${col}): ${grid[row][col]}`);
        
        for (const [dr, dc] of directions) {
            queue.push([row + dr, col + dc]);
        }
    }
    
    return values;
}

// 2. BFS for FULL MATRIX TRAVERSAL (like your class)
function bfsFullMatrix(grid) {
    const directions = [[-1, 0], [0, 1], [1, 0], [0, -1]];
    const visited = new Array(grid.length)
        .fill(0)
        .map(() => new Array(grid[0].length).fill(false));
    
    const queue = [[0, 0]]; // Always start at (0,0)
    const values = [];
    
    while (queue.length) {
        const [row, col] = queue.shift();
        
        if (row < 0 || row >= grid.length || 
            col < 0 || col >= grid[0].length ||
            visited[row][col]) {
            // NOTE: We don't skip water ('0') - we visit everything!
            continue;
        }
        
        visited[row][col] = true;
        values.push(grid[row][col]);
        console.log(`Full: Visiting (${row}, ${col}): ${grid[row][col]}`);
        
        for (const [dr, dc] of directions) {
            queue.push([row + dr, col + dc]);
        }
    }
    
    return values;
}

// Test both
const grid = [
    ["1", "1", "0"],
    ["0", "1", "0"], 
    ["0", "0", "1"]
];

console.log("Grid:");
grid.forEach((row, i) => console.log(`Row ${i}: [${row.join(', ')}]`));

console.log("\n--- Connected Component BFS from (0,0) ---");
console.log("(Only visits connected '1's)");
const connected = bfsConnectedComponent(grid, 0, 0);
console.log("Result:", connected);

console.log("\n--- Full Matrix BFS ---");
console.log("(Visits everything, including '0's)");
const full = bfsFullMatrix(grid);
console.log("Result:", full);

console.log("\n=== Which One Do You Want? ===");
console.log("🏝️ For Islands Problem: Use Connected Component BFS");
console.log("📚 For Class Assignment: Use Full Matrix BFS");
console.log("🔍 Your class example visited ALL cells, so you want Full Matrix BFS!");