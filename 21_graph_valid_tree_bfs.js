// 21_graph_valid_tree.js
// Problem 21: Graph Valid Tree
//
// You are given n nodes labeled from 0 to n - 1 and a list of undirected edges.
// Write a function to check whether these edges make up a valid tree.
//
// A valid tree must satisfy two conditions:
// 1. All nodes are connected (only one connected component)
// 2. There are no cycles (exactly n-1 edges for n nodes)
//
// Example 1:
// Input: n = 5, edges = [[0,1],[0,2],[0,3],[1,4]]
// Output: true
// Explanation: Forms a valid tree
//
// Example 2:
// Input: n = 5, edges = [[0,1],[1,2],[2,3],[1,3],[1,4]]
// Output: false
// Explanation: Contains a cycle: 1-2-3-1
//
// Example 3:
// Input: n = 5, edges = [[0,1],[0,2]]
// Output: false
// Explanation: Not all nodes are connected
//
// Constraints:
// - 1 <= n <= 2000
// - 0 <= edges.length <= 5000
// - edges[i].length == 2
// - 0 <= ai, bi < n
// - ai != bi
// - There are no duplicate edges
//
// Hint: A tree with n nodes must have exactly n-1 edges and be fully connected.

// Use a for loop to build an adjacendy list from the edges. For example, for edges: [[0,1],[0,2],[0,3],[1,4]], adjlist is [[1, 2, 3],[0, 4],[0],[0],[1]]
// Then, use dfs to iterate through the adjacency list to find all the connected nodes to detect circle. If there are more than one group of connected nodes, that means all the nodes in the graph are not connected.

function validTree(n, edges) {
    const adjList = Array.from({length: n}, () => []);
    for (const edge of edges) {
        adjList[edge[0]].push(edge[1]);
        adjList[edge[1]].push(edge[0]);
    }
    // console.log(adjList);
    // adjList = [[1, 2, 3],[0, 4],[0],[0],[1]]
    //             0         1      2.  3.  4
    const visited = new Set();
    
    function bfs(startIndex) {
        // console.log('startIndex:', startIndex);
        if (visited.has(startIndex)) return [0, false];

        // Queue now stores [currentNode, parentNode] pairs
        const queue = [[startIndex, -1]]; // -1 means no parent for start node
        visited.add(startIndex);

        while (queue.length > 0) {
            const [currentIndex, parent] = queue.shift();
            
            for (const neighbor of adjList[currentIndex]) {
                if (visited.has(neighbor)) {
                    // console.log("neighbor:", neighbor, ", parent:", parent);
                    // If we see a visited node that's NOT our parent, it's a cycle
                    if (neighbor !== parent) {
                        // console.log('Cycle detected:', currentIndex, '->', neighbor, ', parent:', parent);
                        return [1, true]; // Found cycle
                    }
                    // If it's the parent, just continue (normal backtrack)
                    continue;
                }
                visited.add(neighbor);
                queue.push([neighbor, currentIndex]); // currentIndex becomes parent of neighbor
            }
        }
        return [1, false]; // No cycle found
    }
    let componentCount = 0;
    for (let i = 0; i < adjList.length; i++) {
        const [components, hasCycle] = bfs(i);
        
        // If we found a cycle, immediately return false
        if (hasCycle) {
            return false;
        }
        
        componentCount += components;
    }

    // Valid tree: exactly 1 component AND no cycles
    return componentCount === 1;
}

// Test cases
console.log(validTree(5, [[0,1],[0,2],[0,3],[1,4]])); // true
console.log(validTree(5, [[0,1],[1,2],[2,3],[1,3],[1,4]])); // false (cycle)
console.log(validTree(5, [[0,1],[0,2]])); // false (disconnected)
console.log(validTree(1, [])); // true (single node)
console.log(validTree(2, [[0,1]])); // true
console.log(validTree(2, [])); // false (disconnected)