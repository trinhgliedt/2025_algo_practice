// 🔗 Problem: Clone Graph
// Given a reference of a node in a connected undirected graph.
// Return a deep copy (clone) of the graph.
// Each node in the graph contains a value (int) and a list (List[Node]) of its neighbors.

// Node class definition (given):
class Node {
    constructor(val, neighbors = []) {
        this.val = val;
        this.neighbors = neighbors;
    }
}

// Examples:
// Input: adjList = [[2,4],[1,3],[2,4],[1,3]]
// Output: [[2,4],[1,3],[2,4],[1,3]]
// Explanation: There are 4 nodes in the graph.
// 1st node (val = 1)'s neighbors are 2nd node (val = 2) and 4th node (val = 4).
// 2nd node (val = 2)'s neighbors are 1st node (val = 1) and 3rd node (val = 3).
// 3rd node (val = 3)'s neighbors are 2nd node (val = 2) and 4th node (val = 4).
// 4th node (val = 4)'s neighbors are 1st node (val = 1) and 3rd node (val = 3).

// Input: adjList = [[]]
// Output: [[]]
// Explanation: The input contains a single empty node.

// Input: adjList = []
// Output: []
// Explanation: The input graph is empty.

function dfs(node, visited) {
    if (visited.has(node)) {
        return visited.get(node);
    }

    const clone = new Node(node.val);
    visited.set(node, clone);

    for (const neighbor of node.neighbors) {
        clone.neighbors.push(dfs(neighbor, visited));
    }

    return clone;
}

function cloneGraph(node) {
    // Your solution here!
    // Think: How do you create a copy of each node AND maintain all the connections?
    if (!node) return null;

    const visited = new Map();
    return dfs(node, visited);    
}

// Helper function to create test graphs
function createGraph(adjList) {
    if (!adjList || adjList.length === 0) return null;
    
    const nodes = [];
    // Create all nodes first
    for (let i = 0; i < adjList.length; i++) {
        nodes.push(new Node(i + 1));
    }
    
    // Connect neighbors
    for (let i = 0; i < adjList.length; i++) {
        const neighbors = adjList[i];
        for (const neighborVal of neighbors) {
            nodes[i].neighbors.push(nodes[neighborVal - 1]);
        }
    }
    
    return nodes[0]; // Return first node as entry point
}

// Helper function to test if graphs are identical
function compareGraphs(original, cloned) {
    if (!original && !cloned) return true;
    if (!original || !cloned) return false;
    
    const visited = new Set();
    const queue = [[original, cloned]];
    
    while (queue.length) {
        const [orig, clone] = queue.shift();
        
        if (visited.has(orig.val)) continue;
        visited.add(orig.val);
        
        if (orig.val !== clone.val) return false;
        if (orig.neighbors.length !== clone.neighbors.length) return false;
        if (orig === clone) return false; // Should be different objects!
        
        for (let i = 0; i < orig.neighbors.length; i++) {
            queue.push([orig.neighbors[i], clone.neighbors[i]]);
        }
    }
    
    return true;
}

// Test cases
console.log("=== Testing Clone Graph ===");

const graph1 = createGraph([[2,4],[1,3],[2,4],[1,3]]);
const clone1 = cloneGraph(graph1);
console.log("Test 1:", compareGraphs(graph1, clone1)); // Should be true

const graph2 = createGraph([[]]);
const clone2 = cloneGraph(graph2);
console.log("Test 2:", compareGraphs(graph2, clone2)); // Should be true

const graph3 = createGraph([]);
const clone3 = cloneGraph(graph3);
console.log("Test 3:", clone3 === null); // Should be true