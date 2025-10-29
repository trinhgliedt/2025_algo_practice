// 🌊 Clean BFS Implementation (Based on Your Class Learning + Start Point Flexibility)

// This matches your class example structure but adds start point flexibility
function simpleBFS(grid, startRow, startCol) {
    const queue = [[startRow, startCol]];
    const visited = new Array(grid.length).fill(0).map(() => new Array(grid[0].length).fill(false));
    const values = [];
    const directions = [[-1, 0],[0, 1],[1, 0],[0, -1]]

    while (queue.length > 0) {
        const [row, col] = queue.shift();

        if (row < 0 || row > grid.length - 1 || col < 0 || col > grid[0].length - 1 || visited[row][col]) continue;

        visited[row][col] = true;
        values.push(grid[row][col]);

        for (const direction of directions) {
            queue.push([row + direction[0], col + direction[1]]);
        }
    }
    return values;
}

// Alternative using Set for visited (more memory efficient for sparse grids)
function simpleBFSWithSet(grid, startRow, startCol) {
    const queue = [[startRow, startCol]];
    const directions = [[-1,0],[0,1],[1,0],[0,-1]];
    const visited = new Set();
    const values = [];

    while (queue.length > 0) {
        const [row, col] = queue.shift();

        if (row < 0 || row >= grid.length
            || col < 0 || col >= grid[0].length 
            || visited.has(`${row},${col}`)) continue;

            visited.add(`${row},${col}`);
            values.push(grid[row][col]);
            for (const direction of directions) {
                queue.push([row + direction[0], col + direction[1]]);
            }
    }
    return values;
}

// Test both versions
console.log("=== Testing Both BFS Approaches ===");
const grid = [
    ["1", "1", "0"],
    ["0", "1", "0"], 
    ["0", "0", "1"]
];

// console.log("Grid:");
// grid.forEach((row, i) => console.log(`Row ${i}: [${row.join(', ')}]`));

// console.log("\n--- BFS with Matrix (like your class) ---");
// const result1 = simpleBFS(grid, 0, 0);
// console.log("Collected values:", result1);

console.log("\n--- BFS with Set ---");
console.log(simpleBFSWithSet(grid, 0, 0));

// console.log("\n=== Key Similarities to Your Class Example ===");
// console.log("✅ Uses directions array for 4 directions");
// console.log("✅ Uses visited tracking (seen matrix or Set)"); 
// console.log("✅ Processes one node at a time from queue");
// console.log("✅ Continues until queue is empty");
// console.log("✅ Same time/space complexity: O(n)");