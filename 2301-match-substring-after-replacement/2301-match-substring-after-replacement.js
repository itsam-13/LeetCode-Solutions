/**
 * @param {string} s
 * @param {string} sub
 * @param {character[][]} mappings
 * @return {boolean}
 */
var matchReplacement = function(s, sub, mappings) {
    const map = new Map();

    for (const [oldChar, newChar] of mappings) {
        if (!map.has(oldChar)) {
            map.set(oldChar, new Set());
        }
        map.get(oldChar).add(newChar);
    }

    for (let i = 0; i <= s.length - sub.length; i++) {
        let matched = true;

        for (let j = 0; j < sub.length; j++) {
            const a = sub[j];
            const b = s[i + j];

            if (a !== b && !map.get(a)?.has(b)) {
                matched = false;
                break;
            }
        }
        if (matched) return true;
    }
    return false;
};