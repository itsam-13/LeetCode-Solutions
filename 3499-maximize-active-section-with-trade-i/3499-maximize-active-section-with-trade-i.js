/**
 * @param {string} s
 * @return {number}
 */
var maxActiveSectionsAfterTrade = function(s) {
    let ones = 0;
    let prevZero = -1;
    let maxGain = 0;
    let i = 0;

    while (i < s.length) {
        let j = i;

        while (j < s.length && s[j] === s[i]) {
            j++;
        }

        const len = j - i;

        if (s[i] === '1') {
            ones += len;
        } else {
            if (prevZero !== -1) {
                maxGain = Math.max(maxGain, prevZero + len);
            }

            prevZero = len;
        }
        i = j;
    }
    return ones + maxGain;
};