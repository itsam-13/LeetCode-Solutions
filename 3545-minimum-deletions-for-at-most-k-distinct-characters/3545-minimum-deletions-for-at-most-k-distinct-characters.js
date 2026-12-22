/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var minDeletion = function(s, k) {
    const freq = new Map();

    for (const ch of s) {
        freq.set(ch, (freq.get(ch) || 0) + 1);
    }

    const counts = [...freq.values()].sort((a, b) => a - b);

    let deletions = 0;
    let remove = counts.length - k;

    for (let i = 0; i < remove; i++) {
        deletions += counts[i];
    }
    return deletions;
};