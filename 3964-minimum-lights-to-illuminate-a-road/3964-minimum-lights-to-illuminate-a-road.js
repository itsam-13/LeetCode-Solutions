/**
 * @param {number[]} lights
 * @return {number}
 */
var minLights = function(lights) {
    const n = lights.length;
    const diff = new Array(n + 1).fill(0);

    for (let i = 0; i < n; i++) {
        const v = lights[i];

        if (v > 0) {
            const l = Math.max(0, i - v);
            const r = Math.min(n - 1, i + v);

            diff[l]++;
            diff[r + 1]--;
        }
    }

    let active = 0;
    let dark = 0;
    let ans = 0;

    for (let i = 0; i < n; i++) {
        active += diff[i];

        if (active === 0) {
            dark++;
        } else {
            ans += Math.floor((dark + 2) / 3);
            dark = 0;
        }
    }
    ans += Math.floor((dark + 2) / 3);
    return ans;
};