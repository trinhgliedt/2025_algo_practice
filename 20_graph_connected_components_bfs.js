// 20_graph_connected_components.js
// Problem 20: Count Connected Components in an Undirected Graph
//
// You are given an undirected graph represented as an adjacency list.
// The graph may be disconnected and may contain cycles.
//
// Write a function that returns the number of connected components in the graph.
//
// Example 1:
// Input:
//   n = 5
//   edges = [[0,1],[1,2],[3,4]]
// Output: 2
// Explanation: There are two connected components: {0,1,2} and {3,4}
//
// Example 2:
// Input:
//   n = 4
//   edges = [[0,1],[1,2],[2,3],[3,0]]
// Output: 1
// Explanation: All nodes are connected in a cycle.
//
// Constraints:
// - 1 <= n <= 1000
// - 0 <= edges.length <= n * (n - 1) / 2
// - 0 <= edges[i][j] < n
//
// Write your function as:
function countConnectedComponents(n, edges) {
    // build the adjacency list
    // const adjList = Array.from({length: n}, () => []);
    // const adjList = Array(n).fill(0).map(() => new Array(0));
    const adjList = Array(n).fill(0).map(() => []);

    for (const edge of edges) {
        adjList[edge[0]].push(edge[1]);
        adjList[edge[1]].push(edge[0]);
    }

    const visited = new Set();
    let componentCount = 0;

    // bfs to traverse all connected nodes of the current node
    function bfs(startIndex) {
        if (visited.has(startIndex)) {
            return 0
        }
        
        const queue = [startIndex];
        visited.add(startIndex);
        
        while (queue.length > 0) {
            const currentNode = queue.shift(); // dequeue from front
            
            // explore all neighbors of current node
            for (const neighbor of adjList[currentNode]) {
                if (!visited.has(neighbor)) {
                    visited.add(neighbor);
                    queue.push(neighbor); // enqueue to back
                }
            }
        }
        return 1;
    }

    for (let i = 0; i < adjList.length; i++) {
        // console.log('calling dfs for index', itemIndex, 'of adjList');
        componentCount += bfs(i);
    }
    return componentCount;
}

console.log(countConnectedComponents(5, [[0,1],[1,2],[3,4]])); // Output: 2
console.log(countConnectedComponents(4, [[0,1],[1,2],[2,3],[3,0]])); // Output: 1
console.log(countConnectedComponents(0, []));
