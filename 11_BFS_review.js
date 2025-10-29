
// 🌊 Clean BFS Implementation (Based on Your Class Learning + Start Point Flexibility)

// This matches your class example structure but adds start point flexibility
function simpleBFS(grid, startRow, startCol) {
    // Same structure as your class - directions array and seen matrix
    const directions = [
        [-1, 0], // up
        [0, 1],  // right  
        [1, 0],  // down
        [0, -1]  // left
    ];
    
    // Create visited matrix (same as your "seen" matrix)
    const visited = new Array(grid.length)
        .fill(0)
        .map(() => new Array(grid[0].length).fill(false));
    
    const queue = [[startRow, startCol]];
    const values = []; // To collect visited values (optional)
    
    while (queue.length) {
        const currentPos = queue.shift();
        const row = currentPos[0];
        const col = currentPos[1];
        
        // Skip if out of bounds or already visited or water
        if (row < 0 || row >= grid.length || 
            col < 0 || col >= grid[0].length || 
            visited[row][col] ||
            grid[row][col] === '0') {
            continue;
        }
        
        // Mark as visited and collect value
        visited[row][col] = true;
        values.push(grid[row][col]);
        console.log(`Visiting cell (${row}, ${col}): ${grid[row][col]}`);
        
        // Add all neighbors using directions array
        for (let i = 0; i < directions.length; i++) {
            const currentDir = directions[i];
            queue.push([row + currentDir[0], col + currentDir[1]]);
        }
    }
    
    return values;
}

// Alternative using Set for visited (more memory efficient for sparse grids)
function simpleBFSWithSet(grid, startRow, startCol) {
    const directions = [[-1, 0], [0, 1], [1, 0], [0, -1]];
    const visited = new Set();
    const queue = [[startRow, startCol]];
    
    while (queue.length) {
        const [row, col] = queue.shift();
        
        if (row < 0 || row >= grid.length || 
            col < 0 || col >= grid[0].length ||
            visited.has(`${row},${col}`) ||
            grid[row][col] === '0') {
            continue;
        }
        
        visited.add(`${row},${col}`);
        console.log(`Visiting cell (${row}, ${col}): ${grid[row][col]}`);
        
        for (const [dr, dc] of directions) {
            queue.push([row + dr, col + dc]);
        }
    }
}

// Test both versions
console.log("=== Testing Both BFS Approaches ===");
const grid = [
    ["1", "1", "0"],
    ["0", "1", "0"], 
    ["0", "0", "1"]
];

console.log("Grid:");
grid.forEach((row, i) => console.log(`Row ${i}: [${row.join(', ')}]`));

console.log("\n--- BFS with Matrix (like your class) ---");
const result1 = simpleBFS(grid, 0, 0);
console.log("Collected values:", result1);

console.log("\n--- BFS with Set ---");
simpleBFSWithSet(grid, 0, 0);

// console.log("\n=== Key Similarities to Your Class Example ===");
// console.log("✅ Uses directions array for 4 directions");
// console.log("✅ Uses visited tracking (seen matrix or Set)"); 
// console.log("✅ Processes one node at a time from queue");
// console.log("✅ Continues until queue is empty");
// console.log("✅ Same time/space complexity: O(n)");