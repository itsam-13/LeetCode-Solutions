/**
 * @param {number[]} bulbs
 * @return {number[]}
 */
var toggleLightBulbs = function(bulbs) {
    const state = new Array(101).fill(0);

    for (const bulb of bulbs) {
        state[bulb] ^= 1;
    }

    const ans = [];

    for (let i = 1; i <= 100; i++) {
        if (state[i] === 1) {
            ans.push(i);
        }
    }
    return ans;
};