/**
 * @param {number[]} nums
 * @param {number[][]} operations
 * @return {number[]}
 */
var arrayChange = function(nums, operations) {
    const map = new Map();

    for (let i = 0; i < nums.length; i++) {
        map.set(nums[i], i);
    }

    for (const [x, y] of operations) {
        const index = map.get(x);

        nums[index] = y;
        map.set(y, index);
    }
    return nums;
};