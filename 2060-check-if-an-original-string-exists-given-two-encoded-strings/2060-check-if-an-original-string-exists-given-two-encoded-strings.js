/**
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */
var possiblyEquals = function (s1, s2) {
    const memo = new Map();

    function dfs(i, j, diff) {
        const key = `${i},${j},${diff}`;

        if (memo.has(key)) return memo.get(key);

        if (i === s1.length && j === s2.length) return diff === 0;

        const isDigit = (c) => c >= '0' && c <= '9';

        // Parse numbers from s1
        if (i < s1.length && isDigit(s1[i])) {
            let num = 0;

            for (let k = i; k < Math.min(i + 3, s1.length); k++) {
                if (!isDigit(s1[k])) break;

                num = num * 10 + Number(s1[k]);

                if (dfs(k + 1, j, diff + num)) {
                    memo.set(key, true);
                    return true;
                }
            }
        }

        // Parse numbers from s2
        if (j < s2.length && isDigit(s2[j])) {
            let num = 0;

            for (let k = j; k < Math.min(j + 3, s2.length); k++) {
                if (!isDigit(s2[k])) break;

                num = num * 10 + Number(s2[k]);

                if (dfs(i, k + 1, diff - num)) {
                    memo.set(key, true);
                    return true;
                }
            }
        }

        // Match remaining characters
        if (diff > 0 && j < s2.length && !isDigit(s2[j])) {
            if (dfs(i, j + 1, diff - 1)) {
                memo.set(key, true);
                return true;
            }
        } else if (diff < 0 && i < s1.length && !isDigit(s1[i])) {
            if (dfs(i + 1, j, diff + 1)) {
                memo.set(key, true);
                return true;
            }
        } else if (diff === 0 && i < s1.length && j < s2.length && !isDigit(s1[i]) && !isDigit(s2[j]) && s1[i] === s2[j]) {
            if (dfs(i + 1, j + 1, 0)) {
                memo.set(key, true);
                return true;
            }
        }

        memo.set(key, false);
        return false;
    }

    return dfs(0, 0, 0);
};