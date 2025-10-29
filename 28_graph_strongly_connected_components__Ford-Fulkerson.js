// 28_graph_strongly_connected_components.js
// Problem 28: Strongly Connected Components (Kosaraju's Algorithm)
//
// Given a directed graph as an edge list, return the number of strongly connected components (SCCs).
//
// Example 1:
// Input: n = 5, edges = [[0,1],[1,2],[2,0],[1,3],[3,4]]
// Output: 3
// Explanation: SCCs are [0,1,2], [3], [4]
//
// Example 2:
// Input: n = 4, edges = [[0,1],[1,2],[2,3]]
// Output: 4
// Explanation: Each node is its own SCC.
//
// Example 3:
// Input: n = 4, edges = [[0,1],[1,2],[2,0],[2,3],[3,2]]
// Output: 2
// Explanation: SCCs are [0,1,2], [3]
//
// Constraints:
// - 1 <= n <= 1000
// - 0 <= edges.length <= n * (n - 1)
// - 0 <= edges[i][0], edges[i][1] < n
//
// Hint: Use Kosaraju's algorithm (DFS twice: once on original graph, once on reversed graph).

function stronglyConnectedComponents(n, edges) {
    // Implement Kosaraju's algorithm here
    const adjList = Array.from({length: n}, () => []);
    for (const [u, v] of edges) {
        adjList[u].push(v); // directed edge, so only one direction
    }

    const stack = [...adjList[edges[0]]];
    const visited = new Set();
    let noOfComponents = 0;
    
    function dfs(stack) {
        const [_, v] = stack.pop();
        if (!visited.has(v)) {
            visited.add(v);
            stack.push(...adjList[v])
        }
    }
    dfs(stack);


}

// Test cases
console.log(stronglyConnectedComponents(5, [[0,1],[1,2],[2,0],[1,3],[3,4]])); // 3
console.log(stronglyConnectedComponents(4, [[0,1],[1,2],[2,3]])); // 4
console.log(stronglyConnectedComponents(4, [[0,1],[1,2],[2,0],[2,3],[3,2]])); // 2

// ---
// Strongly Connected Component (SCC) definition:
// An SCC in a directed graph is a group of nodes where every node can reach every other node in the group via directed paths.
// For any two nodes u and v in an SCC, there is a path from u to v and a path from v to u (following the direction of edges).
// The connection is “strong” because it’s mutual and direct—no node in the group is unreachable from any other node in the same group.
// Yes, there can be cycles in a strongly connected component. In fact, cycles are common in SCCs because every node must be reachable from every other node, which often requires cycles in the directed graph.

