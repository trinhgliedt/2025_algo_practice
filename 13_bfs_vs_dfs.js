// 🔄 BFS vs DFS: The ONLY Difference That Changes Everything!

console.log("=== BFS vs DFS: Spot the Difference! ===\n");

const grid = [
    ["1", "1", "0"],
    ["0", "1", "0"], 
    ["0", "0", "1"]
];

// 🌊 BFS (Breadth-First Search) - Uses QUEUE
function bfsIterative(grid, startRow, startCol) {
    const directions = [[-1, 0], [0, 1], [1, 0], [0, -1]];
    const visited = new Set();
    const queue = [[startRow, startCol]];  // ← QUEUE (FIFO)
    
    console.log("🌊 BFS Traversal Order:");
    while (queue.length) {
        const [row, col] = queue.shift();  // ← REMOVE FROM FRONT (FIFO)
        
        if (row < 0 || row >= grid.length || 
            col < 0 || col >= grid[0].length ||
            visited.has(`${row},${col}`)) {
            continue;
        }
        
        visited.add(`${row},${col}`);
        console.log(`  Visit (${row}, ${col}): ${grid[row][col]}`);
        
        for (const [dr, dc] of directions) {
            queue.push([row + dr, col + dc]);  // ← ADD TO BACK
        }
    }
}

// 🏔️ DFS (Depth-First Search) - Uses STACK  
function dfsIterative(grid, startRow, startCol) {
    const directions = [[-1, 0], [0, 1], [1, 0], [0, -1]];
    const visited = new Set();
    const stack = [[startRow, startCol]];  // ← STACK (LIFO)
    
    console.log("\n🏔️ DFS Traversal Order:");
    while (stack.length) {
        const [row, col] = stack.pop();    // ← REMOVE FROM BACK (LIFO)
        
        if (row < 0 || row >= grid.length || 
            col < 0 || col >= grid[0].length ||
            visited.has(`${row},${col}`)) {
            continue;
        }
        
        visited.add(`${row},${col}`);
        console.log(`  Visit (${row}, ${col}): ${grid[row][col]}`);
        
        for (const [dr, dc] of directions) {
            stack.push([row + dr, col + dc]); // ← ADD TO BACK
        }
    }
}

// 📊 Show the KEY difference
console.log("=== 🔑 THE ONLY DIFFERENCE ===");
console.log("BFS: queue.shift()  ← Takes from FRONT (First In, First Out)");
console.log("DFS: stack.pop()   ← Takes from BACK  (Last In, First Out)");
console.log("\nThis changes the ENTIRE traversal pattern!\n");

// Test both on same grid
console.log("Grid:");
grid.forEach((row, i) => console.log(`Row ${i}: [${row.join(', ')}]`));

bfsIterative(grid, 0, 0);
dfsIterative(grid, 0, 0);

console.log("\n=== 🎯 RESULT ===");
console.log("🌊 BFS: Explores LEVEL by LEVEL (like ripples in water)");
console.log("🏔️ DFS: Goes DEEP first, then backtracks (like cave exploration)");
console.log("\n💡 Same code structure, COMPLETELY different behavior!");