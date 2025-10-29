// 24_dijkstras_algorithm.js
// Dijkstra's Algorithm: Find Shortest Path from Start to All Nodes
//
// Given a directed, weighted graph as an edge list and a start node, return an array of minimum costs from start to every node.
// If a node is unreachable, its cost should be Infinity.
//
// Example 1:
// Input: n = 5, edges = [[0,1,2],[0,2,4],[1,2,1],[1,3,7],[2,4,3],[3,4,1]], start = 0
// Output: [0,2,3,9,6]
// Explanation: Minimum cost from 0 to each node
//
// Example 2:
// Input: n = 3, edges = [[0,1,5],[1,2,2]], start = 0
// Output: [0,5,7]
//
// Example 3:
// Input: n = 4, edges = [[0,1,1],[1,2,1]], start = 0
// Output: [0,1,2,Infinity]
//
// Constraints:
// - 1 <= n <= 1000
// - 0 <= edges.length <= n * (n - 1)
// - 0 <= edges[i][0], edges[i][1] < n
// - 0 <= edges[i][2] <= 10^5
// - 0 <= start < n
//
// Hint: Use a min-heap (priority queue) to always expand the node with the smallest known cost.

function dijkstra(n, edges, start) {
    // Build adjacency list
    const adjList = Array.from({length: n}, () => []);
    for (const [u, v, w] of edges) {
        adjList[u].push([v, w]);
    }

    // Distance array, initialized to Infinity
    const dist = Array(n).fill(Infinity);
    dist[start] = 0;

    // Min-heap priority queue: [cost, node]
    const heap = [[0, start]];

    while (heap.length > 0) {
        // Find node with smallest cost
        heap.sort((a, b) => a[0] - b[0]); // Simple array sort for min-heap
        const [cost, u] = heap.shift();
        if (cost > dist[u]) continue; // Already found a better path
        for (const [v, w] of adjList[u]) {
            if (dist[v] > dist[u] + w) {
                dist[v] = dist[u] + w;
                heap.push([dist[v], v]);
            }
        }
    }
    return dist;
}

/*
Step-by-step Dijkstra's example for:
n = 5
edges = [[0,1,2],[0,2,4],[1,2,1],[1,3,7],[2,4,3],[3,4,1]]
start = 0

Initial adjList:
[
  [ [1,2], [2,4] ], // node 0
  [ [2,1], [3,7] ], // node 1
  [ [4,3] ],        // node 2
  [ [4,1] ],        // node 3
  []               // node 4
]

Step 1:
- Current node: 0
- Adjacent nodes: [1, 2]
- Update distance for node 1: 0 + 2 = 2 (via node 0)
- Update distance for node 2: 0 + 4 = 4 (via node 0)
- dist = [0, 2, 4, Infinity, Infinity]

Step 2:
- Current node: 1
- Adjacent nodes: [2, 3]
- Update distance for node 2: 2 + 1 = 3 (via node 1)
- Update distance for node 3: 2 + 7 = 9 (via node 1)
- dist = [0, 2, 3, 9, Infinity]

Step 3:
- Current node: 2
- Adjacent nodes: [4]
- Update distance for node 4: 3 + 3 = 6 (via node 2)
- dist = [0, 2, 3, 9, 6]

Step 4:
- Current node: 4
- No adjacent nodes
- dist = [0, 2, 3, 9, 6]

Final distances: [0, 2, 3, 9, 6]
*/

// Test cases
console.log(dijkstra(5, [[0,1,2],[0,2,4],[1,2,1],[1,3,7],[2,4,3],[3,4,1]], 0)); // [0,2,3,9,6]
console.log(dijkstra(3, [[0,1,5],[1,2,2]], 0)); // [0,5,7]
console.log(dijkstra(4, [[0,1,1],[1,2,1]], 0)); // [0,1,2,Infinity]
console.log(dijkstra(5, [[0,1,10],[0,2,3],[2,1,1],[1,3,2],[2,3,8],[3,4,7],[2,4,2]], 0)); // [0,4,3,6,5]
