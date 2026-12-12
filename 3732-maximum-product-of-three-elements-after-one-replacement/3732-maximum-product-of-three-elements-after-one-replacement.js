/**
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function(nums) {
    nums.sort((a, b) => a - b);

    const n = nums.length;
    const x = 100000;

    const a = nums[0];
    const b = nums[1];
    const c = nums[n - 2];
    const d = nums[n - 1];

    return Math.max(
        a * b * x,
        c * d * x,
        -a * d * x
    );
};