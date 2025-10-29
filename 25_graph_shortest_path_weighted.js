// 24_graph_shortest_path_weighted.js
// Problem 24: Shortest Path in a Weighted Graph (Dijkstra's Algorithm)
//
// Given a directed, weighted graph as an edge list and two nodes, find the minimum cost to travel from start to end.
// If no path exists, return -1.
//
// Example 1:
// Input: n = 5, edges = [[0,1,2],[0,2,4],[1,2,1],[1,3,7],[2,4,3],[3,4,1]], start = 0, end = 4
// Output: 6
// Explanation: 0->1->2->4 (cost 2+1+3=6)
//
// Example 2:
// Input: n = 3, edges = [[0,1,5],[1,2,2]], start = 0, end = 2
// Output: 7
//
// Example 3:
// Input: n = 4, edges = [[0,1,1],[1,2,1]], start = 0, end = 3
// Output: -1
//
// Constraints:
// - 1 <= n <= 1000
// - 0 <= edges.length <= n * (n - 1)
// - 0 <= edges[i][0], edges[i][1] < n
// - 0 <= edges[i][2] <= 10^5
// - 0 <= start, end < n
//
// Hint: Use Dijkstra's algorithm with a min-heap (priority queue) to find the shortest weighted path.

function shortestPathWeighted(n, edges, start, end) {
    const adjList = Array.from({length: n}, () => []);
    for (const [u, v, w] of edges) {
        adjList[u].push([w, v]);
    }
    const dist = new Array(n).fill(Infinity);
    dist[start] = 0;
    const heap = [[0, start]];
    while (heap.length > 0) {
        heap.sort((a, b) => a[0] - b[0]);
        const [cost, u] = heap.shift();
        if (cost > dist[u]) continue;
        for (const [w, v] of adjList[u]) {
            if (dist[v] > w + dist[u]) {
                dist[v] = w + dist[u];
                heap.push([dist[v], v]);
            }
        }
    }
    return dist[end] === Infinity ? -1 : dist[end];
}

// Test cases
console.log(shortestPathWeighted(5, [[0,1,2],[0,2,4],[1,2,1],[1,3,7],[2,4,3],[3,4,1]], 0, 4)); // 6
console.log(shortestPathWeighted(3, [[0,1,5],[1,2,2]], 0, 2)); // 7
console.log(shortestPathWeighted(4, [[0,1,1],[1,2,1]], 0, 3)); // -1
console.log(shortestPathWeighted(6, [[0,1,1],[1,2,2],[2,3,3],[3,4,4],[4,5,5]], 0, 5)); // 15
console.log(shortestPathWeighted(3, [[0,1,1],[1,0,1]], 0, 2)); // -1