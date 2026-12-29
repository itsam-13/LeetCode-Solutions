/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} score
 * @return {number}
 */
var maxProfit = function(n, edges, score) {
    const need = new Array(n).fill(0);

    for (const [u, v] of edges) {
        need[v] |= (1 << u);
    }

    const size = 1 << n;
    const dp = new Float64Array(size);
    dp.fill(-1);
    dp[0] = 0;

    for (let mask = 0; mask < size; mask++) {
        if (dp[mask] === -1) continue;

        const pos = countBits(mask) + 1;

        for (let i = 0; i < n; i++) {
            const bit = 1 << i;

            if (mask & bit) continue;

            if ((mask & need[i]) === need[i]) {
                const nextMask = mask | bit;
                const profit = dp[mask] + score[i] * pos;

                dp[nextMask] = Math.max(dp[nextMask], profit);
            }
        }
    }

    return dp[size - 1];
};

function countBits(x) {
    let count = 0;

    while (x > 0) {
        x &= x - 1;
        count++;
    }
    return count;
}