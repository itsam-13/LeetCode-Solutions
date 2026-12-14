/**
 * @param {number[][]} grid
 * @return {number}
 */
var countPyramids = function (grid) {
    const m = grid.length;
    const n = grid[0].length;

    function count(g) {
        const dp = Array.from({ length: m }, () => Array(n).fill(0));
        let ans = 0;

        for (let i = m - 1; i >= 0; i--) {
            for (let j = 0; j < n; j++) {
                if (g[i][j] === 0) continue;

                dp[i][j] = 1;

                if (i < m - 1 && j > 0 && j < n - 1) {
                    dp[i][j] += Math.min(dp[i + 1][j - 1], dp[i + 1][j], dp[i + 1][j + 1]);
                }
                ans += dp[i][j] - 1;
            }
        }
        return ans;
    }
    return count(grid) + count([...grid].reverse());
};