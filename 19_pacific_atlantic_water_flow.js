// 🌊 Problem: Pacific Atlantic Water Flow
// There is an m x n rectangular island that borders both the Pacific Ocean and Atlantic Ocean.
// The Pacific Ocean touches the island's left and top edges, and the Atlantic Ocean touches the island's right and bottom edges.
// The island is partitioned into a grid of square cells. You are given an m x n integer matrix heights 
// where heights[r][c] represents the height above sea level of the cell at coordinate (r, c).
// The island receives a lot of rain, and the rain water can flow to neighboring cells directly north, south, east, and west 
// if the neighboring cell's height is less than or equal to the current cell's height.
// Water can flow from any cell adjacent to an ocean into that ocean.
// Return a 2D list of grid coordinates result where result[i] = [ri, ci] denotes that rain water can flow from cell (ri, ci) to both the Pacific and Atlantic oceans.

// Examples:
// Input: heights = [[1,2,2,3,5],[3,2,3,4,4],[2,4,5,3,1],[6,7,1,4,5],[5,1,1,2,4]]
// Output: [[0,4],[1,3],[1,4],[2,2],[3,0],[3,1],[4,0]]

// Input: heights = [[1]]
// Output: [[0,0]]

function pacificAtlantic(heights) {
    // Your solution here!
    // Think: Instead of checking from each cell if it can reach both oceans,
    // what if you start from the oceans and see which cells they can reach?
    const noOfRows = heights.length;
    const noOfCols = heights[0].length;
    if (!heights || heights.length === 0) return [];
    
    const startPointsPacific = []; // left and top edge
    const startPointsAtlantic = []; // right and bottom edge

    // pushing first row of each column to Pacific start points and last row of each column to Atlantic start points
    for (let c = 0; c < noOfCols; c++) {
        startPointsPacific.push([0, c]);
        startPointsAtlantic.push([noOfRows - 1, c]);
    }

    // pushing first column of each row to Pacific start points, and last column of each row to Atlantic start points.
    for (let r = 0; r < noOfRows; r++) {
        startPointsPacific.push([r, 0]);
        startPointsAtlantic.push([r, noOfCols - 1])
    }

    const directions = [[-1,0],[0,1],[1,0],[0,-1]];
    const visitedPacific = new Set();
    const visitedAtlantic = new Set();
    // bfs: from each start point, traverse all 4 directions to find the spot with the tallest height. Only move if the next height is taller. And mark the visited spots
    function bfs(startPoints, visited) {
        const q = startPoints.slice();
        // console.log(q);
        for (const [r, c] of q) {
            visited.add(`${r},${c}`);
        }
        while (q.length > 0) {
            const [r, c] = q.shift();
            // check all 4 directions
            for (const [dr, dc] of directions) {
                const nextRow = r + dr, nextCol = c + dc;
                if (nextRow < 0 || nextRow >= noOfRows ||
                    nextCol < 0 || nextCol >= noOfCols ||
                    visited.has(`${nextRow},${nextCol}`)
                ) continue;
                if (heights[nextRow][nextCol] < heights[r][c]) continue;
                visited.add(`${nextRow},${nextCol}`);
                q.push([nextRow, nextCol]);
            }
        }
    }

    bfs(startPointsPacific, visitedPacific);
    bfs(startPointsAtlantic, visitedAtlantic);
    // console.log('visitedPacific', visitedPacific);
    // console.log('visitedAtlantic', visitedAtlantic);
    const result = [];
    for (let r = 0; r < noOfRows; r++) {
        for (let c = 0; c < noOfCols; c++) {
            if (visitedPacific.has(`${r},${c}`) &&
                visitedAtlantic.has(`${r},${c}`))
                result.push([r, c]);
        }
    }
    result.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    return result;
}

// Test cases
console.log("=== Testing Pacific Atlantic Water Flow ===");

const heights1 = [
    [1,2,2,3,5],
    [3,2,3,4,4],
    [2,4,5,3,1],
    [6,7,1,4,5],
    [5,1,1,2,4]
];
console.log("Test 1:", pacificAtlantic(heights1));
// Expected: [[0,4],[1,3],[1,4],[2,2],[3,0],[3,1],[4,0]]

const heights2 = [[1]];
console.log("Test 2:", pacificAtlantic(heights2));
// Expected: [[0,0]]

const heights3 = [
    [1,2,3],
    [8,9,4],
    [7,6,5]
];
console.log("Test 3:", pacificAtlantic(heights3));
// Expected: [[0,2],[1,0],[1,1],[1,2],[2,0],[2,1],[2,2]]

// Visualization for heights1:
// Pacific Ocean
//   ~ ~ ~ ~ ~
// ~ 1 2 2 3 5 ~
// ~ 3 2 3 4 4 ~  Atlantic
// ~ 2 4 5 3 1 ~  Ocean
// ~ 6 7 1 4 5 ~
// ~ 5 1 1 2 4 ~
//   ~ ~ ~ ~ ~
//
// Water flows from higher to lower or equal height
// We need cells that can reach BOTH oceans

console.log("\n💡 Hint: Use DFS/BFS from ocean edges inward!");
console.log("🎯 Key insight: Work backwards from the oceans!");