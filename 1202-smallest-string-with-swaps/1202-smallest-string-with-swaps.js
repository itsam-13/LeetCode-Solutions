/**
 * @param {string} s
 * @param {number[][]} pairs
 * @return {string}
 */
var smallestStringWithSwaps = function (s, pairs) {
    const n = s.length;
    const parent = Array.from({ length: n }, (_, i) => i);

    const find = (x) => {
        if (parent[x] !== x) parent[x] = find(parent[x]);
        return parent[x];
    };

    const union = (a, b) => {
        const rootA = find(a);
        const rootB = find(b);

        if (rootA !== rootB) parent[rootA] = rootB;
    };

    for (const [a, b] of pairs) {
        union(a, b);
    }

    const groups = new Map();

    for (let i = 0; i < n; i++) {
        const root = find(i);

        if (!groups.has(root)) groups.set(root, []);

        groups.get(root).push(s[i]);
    }

    for (const chars of groups.values()) {
        chars.sort();
        chars.reverse();
    }

    const result = [];

    for (let i = 0; i < n; i++) {
        const root = find(i);
        result.push(groups.get(root).pop());
    }
    return result.join("");
};