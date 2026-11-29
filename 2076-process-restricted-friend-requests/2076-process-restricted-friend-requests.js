/**
 * @param {number} n
 * @param {number[][]} restrictions
 * @param {number[][]} requests
 * @return {boolean[]}
 */
var friendRequests = function (n, restrictions, requests) {
    const parent = Array.from({ length: n }, (_, i) => i);
    const size = new Array(n).fill(1);

    const find = (x) => {
        if (parent[x] !== x) parent[x] = find(parent[x]);

        return parent[x];
    };

    const union = (a, b) => {
        let ra = find(a);
        let rb = find(b);

        if (ra === rb) return;

        if (size[ra] < size[rb]) [ra, rb] = [rb, ra];

        parent[rb] = ra;
        size[ra] += size[rb];
    };

    const answer = [];

    for (const [u, v] of requests) {
        const ru = find(u);
        const rv = find(v);

        if (ru === rv) {
            answer.push(true);
            continue;
        }

        let valid = true;

        for (const [x, y] of restrictions) {
            const rx = find(x);
            const ry = find(y);

            if ((rx === ru && ry === rv) || (rx === rv && ry === ru)) {
                valid = false;
                break;
            }
        }

        if (valid) union(ru, rv);

        answer.push(valid);
    }
    return answer;
};