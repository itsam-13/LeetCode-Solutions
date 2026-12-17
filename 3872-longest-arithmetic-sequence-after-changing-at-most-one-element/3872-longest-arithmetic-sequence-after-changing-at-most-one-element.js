/**
 * @param {number[]} nums
 * @return {number}
 */
var longestArithmetic = function (nums) {
    const n = nums.length;

    const left = new Array(n).fill(2);
    const right = new Array(n).fill(2);

    left[0] = 1;
    right[n - 1] = 1;

    for (let i = 2; i < n; i++) {
        if (nums[i] - nums[i - 1] === nums[i - 1] - nums[i - 2])
            left[i] = left[i - 1] + 1;

    }

    for (let i = n - 3; i >= 0; i--) {
        if (nums[i + 1] - nums[i] === nums[i + 2] - nums[i + 1])
            right[i] = right[i + 1] + 1;
    }

    let ans = Math.max(left[n - 2], right[1]) + 1;

    for (let i = 1; i < n - 1; i++) {
        let best = Math.max(left[i - 1], right[i + 1]) + 1;

        const diff = nums[i + 1] - nums[i - 1];

        if (diff % 2 === 0) {
            const d = diff / 2;

            const l = i > 1 && nums[i - 1] - nums[i - 2] === d ? left[i - 1] : 1;

            const r = i < n - 2 && nums[i + 2] - nums[i + 1] === d ? right[i + 1] : 1;

            best = Math.max(best, l + r + 1);
        }
        ans = Math.max(ans, best);
    }
    return ans;
};