/**
 * @param {string} s
 * @return {number}
 */
var appealSum = function(s) {
    const lastSeen = new Array(26).fill(-1);

    let curr = 0;
    let ans = 0;

    for (let i = 0; i < s.length; i++) {
        const idx = s.charCodeAt(i) - 97;

        curr += i - lastSeen[idx];
        ans += curr;

        lastSeen[idx] = i;
    }

    return ans;
};