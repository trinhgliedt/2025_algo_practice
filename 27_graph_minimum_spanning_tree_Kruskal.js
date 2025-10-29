// 27_graph_minimum_spanning_tree.js
// Problem 27: Minimum Spanning Tree (Kruskal's Algorithm)
//
// Given an undirected, weighted graph as an edge list, find the total weight of its minimum spanning tree (MST).
// If the graph is disconnected, return -1.
//
// Example 1:
// Input: n = 4, edges = [[0,1,1],[0,2,4],[1,2,2],[1,3,5],[2,3,3]]
// Output: 6
// Explanation: MST edges are [0,1,1], [1,2,2], [2,3,3] (total = 1+2+3=6)
//
// Example 2:
// Input: n = 3, edges = [[0,1,1],[1,2,2]]
// Output: 3
//
// Example 3:
// Input: n = 4, edges = [[0,1,1],[2,3,2]]
// Output: -1 (graph is disconnected)
//
// Constraints:
// - 1 <= n <= 1000
// - 0 <= edges.length <= n * (n - 1) / 2
// - 0 <= edges[i][0], edges[i][1] < n
// - 0 <= edges[i][2] <= 10^5
//
// Hint: Use Kruskal's algorithm with Union-Find to build the MST.

function minimumSpanningTree(n, edges) {
    // Implement Kruskal's algorithm here
    // Kruskal’s: Add edges in order of increasing weight, using Union-Find to avoid cycles.
    if (edges.length < n - 1) return -1;
    const parent = Array.from({length: n}, (_, i) => i);
    edges.sort((a, b) => a[2] - b[2]); // sort edge in increasing weight
    let cost = 0;
    for (const [u, v, w] of edges) {
        if (find(u) === find(v)) continue; // circle
        union(u, v);
        cost += w;
    }
    function find(x) {
        if (x !== parent[x]) return find(parent[x]);
        return parent[x];
    }
    function union(x, y) {
        parent[find(x)] = find(y);
    }
    return cost;
}

// Test cases
console.log(minimumSpanningTree(4, [[0,1,1],[0,2,4],[1,2,2],[1,3,5],[2,3,3]])); // 6
console.log(minimumSpanningTree(3, [[0,1,1],[1,2,2]])); // 3
console.log(minimumSpanningTree(4, [[0,1,1],[2,3,2]])); // -1

// A minimum spanning tree (MST) is a subset of the edges in a connected, undirected, weighted graph that:

// Connects all the nodes (no cycles, fully connected).
// Has the minimum possible total edge weight.
// Think of it as the cheapest way to connect all points in a network, using only the edges you need, and without any loops.

// Example:
// If you have cities connected by roads with different costs, the MST is the set of roads that connects all cities with the lowest total cost, and no city is left out.

// Algorithms:

// Kruskal’s: Add edges in order of increasing weight, using Union-Find to avoid cycles.
// Prim’s: Grow the tree from one node, always adding the cheapest edge to a new node.
// MSTs are used in network design, clustering, and more. If the graph is disconnected, no MST exists.