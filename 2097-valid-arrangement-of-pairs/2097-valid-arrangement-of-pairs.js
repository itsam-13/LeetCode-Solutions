/**
 * @param {number[][]} pairs
 * @return {number[][]}
 */
var validArrangement = function (pairs) {
    const graph = new Map();
    const indegree = new Map();
    const outdegree = new Map();

    for (const [u, v] of pairs) {
        if (!graph.has(u)) graph.set(u, []);

        graph.get(u).push(v);

        outdegree.set(u, (outdegree.get(u) || 0) + 1);
        indegree.set(v, (indegree.get(v) || 0) + 1);
    }

    let start = pairs[0][0];

    for (const [node, degree] of outdegree) {
        if (degree > (indegree.get(node) || 0)) {
            start = node;
            break;
        }
    }

    const stack = [start];
    const path = [];

    while (stack.length > 0) {
        const node = stack[stack.length - 1];
        const edges = graph.get(node);

        if (edges && edges.length > 0) stack.push(edges.pop());
        else path.push(stack.pop());
    }

    path.reverse();

    const result = [];

    for (let i = 0; i < path.length - 1; i++) {
        result.push([path[i], path[i + 1]]);
    }
    return result;
};