/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var canMakeSubsequence = function(s, t) {
    const n = s.length;
    const m = t.length;

    if (n > m) return false;

    const left = new Array(n + 1).fill(m);
    left[0] = -1;

    let j = 0;

    for (let i = 0; i < n; i++) {
        while (j < m && s[i] !== t[j]) j++;

        if (j === m) break;

        left[i + 1] = j++;
    }

    if (left[n] !== m) return true;

    const right = new Array(n + 1).fill(-1);
    right[n] = m;

    j = m - 1;

    for (let i = n - 1; i >= 0; i--) {
        while (j >= 0 && s[i] !== t[j]) j--;

        if (j < 0) break;

        right[i] = j--;
    }

    for (let i = 0; i < n; i++) {
        const prefixEnd = left[i];
        const suffixStart = right[i + 1];

        if (prefixEnd !== m &&
            suffixStart !== -1 &&
            suffixStart - prefixEnd >= 2) {
            return true;
        }
    }
    return false;
};