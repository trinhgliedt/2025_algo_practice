// 26_graph_shortest_path_with_negative_weights.js
// Problem 26: Shortest Path in a Weighted Graph with Negative Weights (Bellman-Ford Algorithm)
//
// Given a directed, weighted graph as an edge list and two nodes, find the minimum cost to travel from start to end.
// The graph may contain negative edge weights, but no negative cycles.
// If no path exists, return -1.
//
// Example 1:
// Input: n = 5, edges = [[0,1,2],[0,2,4],[1,2,-1],[1,3,7],[2,4,3],[3,4,1]], start = 0, end = 4
// Output: 5
// Explanation: 0->1->2->4 (cost 2+(-1)+3=4), but 0->2->4 (cost 4+3=7). The minimum is 5.
//
// Example 2:
// Input: n = 3, edges = [[0,1,-5],[1,2,2]], start = 0, end = 2
// Output: -3
//
// Example 3:
// Input: n = 4, edges = [[0,1,1],[1,2,1]], start = 0, end = 3
// Output: -1
//
// Constraints:
// - 1 <= n <= 1000
// - 0 <= edges.length <= n * (n - 1)
// - 0 <= edges[i][0], edges[i][1] < n
// - -10^5 <= edges[i][2] <= 10^5
// - 0 <= start, end < n
// - No negative cycles
//
// Hint: Use Bellman-Ford algorithm to handle negative weights.

function shortestPathWithNegativeWeights(n, edges, start, end) {
    const dist = new Array(n).fill(Infinity);
    dist[start] = 0;
    for (let i = 0; i < n - 1; i++) {
        for (const [u, v, w] of edges) {
            if (dist[u] !== Infinity && dist[v] > dist[u] + w) {
                dist[v] = dist[u] + w;
            }
        }
    }
    return dist[end] === Infinity ? -1 : dist[end];
}

// Test cases
console.log(shortestPathWithNegativeWeights(5, [[0,1,2],[0,2,4],[1,2,-1],[1,3,7],[2,4,3],[3,4,1]], 0, 4)); // 4
console.log(shortestPathWithNegativeWeights(3, [[0,1,-5],[1,2,2]], 0, 2)); // -3
console.log(shortestPathWithNegativeWeights(4, [[0,1,1],[1,2,1]], 0, 3)); // -1
console.log(shortestPathWithNegativeWeights(6, [[0,1,1],[1,2,-2],[2,3,3],[3,4,4],[4,5,5]], 0, 5)); // 11
console.log(shortestPathWithNegativeWeights(3, [[0,1,1],[1,0,-2]], 0, 2)); // -1
