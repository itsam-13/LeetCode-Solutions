/**
 * @param {number[]} nums
 * @return {number}
 */
var subArrayRanges = function (nums) {
    const n = nums.length;

    function sumContributions(isMax) {
        const stack = [];
        let sum = 0;

        for (let i = 0; i <= n; i++) {
            while (stack.length && (i === n || (isMax ? nums[stack[stack.length - 1]] < nums[i] : nums[stack[stack.length - 1]] > nums[i]))) {
                const mid = stack.pop();
                const left = stack.length ? stack[stack.length - 1] : -1;
                const right = i;

                sum += nums[mid] * (mid - left) * (right - mid);
            }
            stack.push(i);
        }
        return sum;
    }
    return sumContributions(true) - sumContributions(false);
};