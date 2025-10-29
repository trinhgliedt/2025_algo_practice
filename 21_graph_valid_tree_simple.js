// 21_graph_valid_tree_simple.js
// Problem 21: Graph Valid Tree - Simple Mathematical Approach
//
// This approach uses the mathematical property of trees:
// A tree with n nodes has EXACTLY n-1 edges AND is fully connected
//
// If a connected graph has exactly n-1 edges, it CANNOT have cycles
// (because adding any edge to a tree creates exactly one cycle)

function validTree(n, edges) {
    // Step 1: Quick edge count check
    // A tree with n nodes must have exactly n-1 edges
    if (edges.length !== n - 1) {
        return false; // Too many edges = cycle, too few = disconnected
    }
    
    // Step 2: Build adjacency list
    const adjList = Array(n).fill(0).map(() => []);
    for (const [u, v] of edges) {
        adjList[u].push(v);
        adjList[v].push(u);
    }
    
    // Step 3: Check connectivity using simple BFS
    // No need to detect cycles since we already verified edge count!
    const visited = new Set();
    
    function bfs(startNode) {
        const queue = [startNode];
        visited.add(startNode);
        
        while (queue.length > 0) {
            const currentNode = queue.shift();
            
            for (const neighbor of adjList[currentNode]) {
                if (!visited.has(neighbor)) {
                    visited.add(neighbor);
                    queue.push(neighbor);
                }
            }
        }
    }
    
    // Start BFS from node 0 (any node works)
    bfs(0);
    
    // If we visited all n nodes, the graph is connected
    // Since we already verified n-1 edges, it's a valid tree!
    return visited.size === n;
}

// Test cases
console.log("=== Simple Mathematical Approach ===");
console.log(validTree(5, [[0,1],[0,2],[0,3],[1,4]])); // true
console.log(validTree(5, [[0,1],[1,2],[2,3],[1,3],[1,4]])); // false (too many edges)
console.log(validTree(5, [[0,1],[0,2]])); // false (too few edges)
console.log(validTree(1, [])); // true (single node)
console.log(validTree(2, [[0,1]])); // true
console.log(validTree(2, [])); // false (too few edges)

// Additional test cases to show the power of this approach
console.log("\n=== Additional Tests ===");
console.log(validTree(4, [[0,1],[1,2],[2,3],[3,0]])); // false (4 edges for 4 nodes = cycle)
console.log(validTree(6, [[0,1],[1,2],[2,3],[3,4]])); // false (5 edges for 6 nodes = disconnected)

/*
Why this works:

Mathematical Theorem: A graph is a tree if and only if:
1. It is connected AND
2. It has exactly n-1 edges (for n vertices)

Proof insight:
- If connected + n-1 edges → cannot have cycles (adding any edge creates cycle)
- If connected + more than n-1 edges → must have cycles
- If connected + less than n-1 edges → impossible (need at least n-1 to connect n nodes)

Time Complexity: O(V + E) - same as cycle detection but simpler logic
Space Complexity: O(V + E) - for adjacency list and visited set

This approach is:
✅ Faster to implement
✅ Less error-prone 
✅ Uses fundamental graph theory
✅ Same time complexity as explicit cycle detection
*/