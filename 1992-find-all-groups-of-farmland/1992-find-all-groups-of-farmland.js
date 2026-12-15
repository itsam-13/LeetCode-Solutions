/**
 * @param {number[][]} land
 * @return {number[][]}
 */
var findFarmland = function (land) {
    const m = land.length;
    const n = land[0].length;
    const result = [];

    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (land[i][j] !== 1) continue;

            let maxRow = i;
            let maxCol = j;

            const stack = [[i, j]];
            land[i][j] = 0;

            while (stack.length > 0) {
                const [r, c] = stack.pop();

                maxRow = Math.max(maxRow, r);
                maxCol = Math.max(maxCol, c);

                const directions = [
                    [1, 0],
                    [0, 1],
                    [-1, 0],
                    [0, -1]
                ];

                for (const [dr, dc] of directions) {
                    const nr = r + dr;
                    const nc = c + dc;

                    if (nr >= 0 && nr < m && nc >= 0 && nc < n && land[nr][nc] === 1) {
                        land[nr][nc] = 0;
                        stack.push([nr, nc]);
                    }
                }
            }
            result.push([i, j, maxRow, maxCol]);
        }
    }
    return result;
};