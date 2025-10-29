// 23_graph_shortest_path.js
// Problem 23: Shortest Path in an Unweighted Graph (BFS)
//
// Given an undirected, unweighted graph as an edge list and two nodes, find the length of the shortest path between them.
// If no path exists, return -1.
//
// Example 1:
// Input: n = 6, edges = [[0,1],[0,2],[1,3],[2,3],[3,4],[4,5]], start = 0, end = 5
// Output: 4
// Explanation: 0-1-3-4-5 or 0-2-3-4-5
//
// Example 2:
// Input: n = 4, edges = [[0,1],[1,2]], start = 0, end = 3
// Output: -1
// Explanation: Node 3 is not reachable from node 0
//
// Constraints:
// - 1 <= n <= 1000
// - 0 <= edges.length <= n * (n - 1) / 2
// - 0 <= edges[i][j] < n
// - 0 <= start, end < n
//
// Hint: Use BFS to find the shortest path in an unweighted graph.

function shortestPath(n, edges, start, end) {
    // Your solution here
    // build the adjacency list
    // edges = [[0,1],[0,2],[1,3],[2,3],[3,4],[4,5]], start = 0, end = 3
    const adjList = Array.from({length: n}, () => []);

    for (const [u, v] of edges) {
        adjList[u].push(v);
        adjList[v].push(u);
    }
    // console.log(adjList);
    // [ [ 1, 2 ], [ 0, 3 ], [ 0, 3 ], [ 1, 2, 4 ], [ 3, 5 ], [ 4 ] ]
    //.  0          1         2         3            4         5

    const visited = new Set();
    const queue = [[start, 0]]; // node, and distance
    while (queue.length > 0) {
        const [currentNode, currentDistance] = queue.shift();
        if (currentNode === end) return currentDistance;
        if (!visited.has(currentNode)) {
            visited.add(currentNode);
            for (const neighbor of adjList[currentNode]) {
                queue.push([neighbor, currentDistance + 1]);
            }
        }
    }
    return -1;
}

// Test cases
console.log(shortestPath(6, [[0,1],[0,2],[1,3],[2,3],[3,4],[4,5]], 0, 5)); // 4
console.log(shortestPath(4, [[0,1],[1,2]], 0, 3)); // -1
console.log(shortestPath(5, [[0,1],[1,2],[2,3],[3,4]], 0, 4)); // 4
console.log(shortestPath(5, [[0,1],[1,2],[2,3],[3,4]], 4, 0)); // 4
console.log(shortestPath(5, [[0,1],[1,2],[2,3],[3,4]], 0, 2)); // 2