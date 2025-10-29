// 22_redundant_connection.js
// Problem 22: Redundant Connection
//
// In this problem, a tree is an undirected graph that is connected and has no cycles.
// You are given a graph that started as a tree with n nodes labeled from 1 to n, 
// with one additional edge added. The added edge has two different vertices chosen 
// from 1 to n, and was not an edge that already existed.
//
// The resulting graph is given as a 2D-array of edges. Each element of edges is a 
// pair [ui, vi] that represents an edge between nodes ui and vi in the graph.
//
// Return an edge that can be removed so that the resulting graph is a tree of n nodes. 
// If there are multiple answers, return the answer that occurs last in the input.
//
// Example 1:
// Input: edges = [[1,2],[1,3],[2,3]]
// Output: [2,3]
// Explanation: Original tree: 1-2, 1-3. Adding [2,3] creates cycle 1-2-3-1
//
// Example 2:
// Input: edges = [[1,2],[2,3],[3,4],[1,4],[1,5]]
// Output: [1,4]
// Explanation: Removing [1,4] breaks the cycle and keeps the tree connected
//
// Example 3:
// Input: edges = [[1,2],[2,3],[3,1]]
// Output: [3,1] 
// Explanation: All edges form a triangle. Last edge [3,1] should be removed.
//
// Constraints:
// - n == edges.length
// - 3 <= n <= 1000
// - edges[i].length == 2
// - 1 <= ui < vi <= edges.length
// - ui != vi
// - There are no repeated edges
// - The given graph is connected
//
// Hint: Process edges one by one. The first edge that creates a cycle is redundant!

function findRedundantConnection(edges) {
    const maxNode = Math.max(...edges.flat());
    // Approach 1: Union-Find (Disjoint Set Union)
    const parent = Array.from({length: maxNode + 1}, (_, i) => i);
    // console.log(parent);

    function find(x) {
        if (parent[x] !== x) parent[x] = find(parent[x]);
        return parent[x];
    }

    function union(x, y) {
        parent[find(x)] = find(y);
    }

    for (const [u, v] of edges) {
        if (find(u) === find(v)) return [u, v];
        union(u, v);
    }
    return [];
    // Approach 2: Build graph incrementally, detect when cycle forms
}

// Test cases
console.log(findRedundantConnection([[1,2],[1,3],[2,3]])); // [2,3]
console.log(findRedundantConnection([[1,2],[2,3],[3,4],[1,4],[1,5]])); // [1,4]
console.log(findRedundantConnection([[1,2],[2,3],[3,1]])); // [3,1]
console.log(findRedundantConnection([[2,3],[5,4],[3,4],[4,1]])); // []

/*
Key Insights:
1. We know exactly ONE edge is redundant (creates the cycle)
2. Process edges in order - first edge that connects already-connected nodes is the answer
3. This is a perfect use case for Union-Find data structure!
4. Alternative: Build adjacency list incrementally and check if nodes are already connected

Think about it: 
- If we process edges [1,2], [1,3], [2,3] in order:
  - [1,2]: connects 1 and 2 ✓
  - [1,3]: connects 1 and 3 ✓  
  - [2,3]: but 2 and 3 are already connected through 1! → redundant
*/


/*
  Union-Find Example (step-by-step):
  Input: edges = [[1,2],[1,3],[2,3]]

  Step 0: Initialization
  parent = [0, 1, 2, 3] (index 0 unused)

  Step 1: Process edge [1,2]
  find(1) -> 1
  find(2) -> 2
  Union: parent[1] = 2
  parent = [0, 2, 2, 3]

  Step 2: Process edge [1,3]
  find(1) -> parent[1]=2, parent[2]=2 -> root is 2
  find(3) -> 3
  Union: parent[2] = 3
  parent = [0, 3, 3, 3]

  Step 3: Process edge [2,3]
  find(2) -> parent[2]=3 -> root is 3
  find(3) -> 3
  Cycle detected! Return [2,3]
  parent = [0, 3, 3, 3]
  */