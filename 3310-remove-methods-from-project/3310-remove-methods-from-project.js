/**
 * @param {number} n
 * @param {number} k
 * @param {number[][]} invocations
 * @return {number[]}
 */
var remainingMethods = function(n, k, invocations) {
    const graph = Array.from({ length: n }, () => []);

    for (const [u, v] of invocations) {
        graph[u].push(v);
    }

    const suspicious = new Array(n).fill(false);
    const stack = [k];
    suspicious[k] = true;

    while (stack.length) {
        const u = stack.pop();

        for (const v of graph[u]) {
            if (!suspicious[v]) {
                suspicious[v] = true;
                stack.push(v);
            }
        }
    }

    for (const [u, v] of invocations) {
        if (!suspicious[u] && suspicious[v]) {
            return Array.from({ length: n }, (_, i) => i);
        }
    }

    const ans = [];

    for (let i = 0; i < n; i++) {
        if (!suspicious[i]) {
            ans.push(i);
        }
    }
    return ans;
};