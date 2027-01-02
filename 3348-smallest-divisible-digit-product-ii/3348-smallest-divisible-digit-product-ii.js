/**
 * @param {string} num
 * @param {number} t
 * @return {string}
 */
var smallestNumber = function(num, t) {
    const digitPrimes = [
        [0, 0, 0, 0],
        [0, 0, 0, 0],
        [1, 0, 0, 0],
        [0, 1, 0, 0],
        [2, 0, 0, 0],
        [0, 0, 1, 0],
        [1, 1, 0, 0],
        [0, 0, 0, 1],
        [3, 0, 0, 0],
        [0, 2, 0, 0]
    ];

    function factorize(x) {
        const res = [0, 0, 0, 0];
        const primes = [2, 3, 5, 7];

        for (let i = 0; i < 4; i++) {
            while (x % primes[i] === 0) {
                x /= primes[i];
                res[i]++;
            }
        }

        return x === 1 ? res : null;
    }

    function toDigits(p) {
        let c8 = Math.floor(p[0] / 3);
        let r2 = p[0] % 3;
        let c9 = Math.floor(p[1] / 2);
        let c3 = p[1] % 2;
        let c4 = Math.floor(r2 / 2);
        let c2 = r2 % 2;
        let c6 = 0;

        if (c2 === 1 && c3 === 1) {
            c2 = c3 = 0;
            c6 = 1;
        }

        if (c3 === 1 && c4 === 1) {
            c2 = 1;
            c6 = 1;
            c3 = c4 = 0;
        }

        return [
            0, 0, c2, c3, c4,
            p[2], c6, p[3], c8, c9
        ];
    }

    function sum(a) {
        return a.reduce((x, y) => x + y, 0);
    }

    function construct(digits) {
        let result = "";

        for (let d = 2; d <= 9; d++) {
            result += String(d).repeat(digits[d]);
        }

        return result;
    }

    function subtract(a, b) {
        return a.map((v, i) => Math.max(0, v - b[i]));
    }

    const required = factorize(t);

    if (required === null) return "-1";

    const minimum = toDigits(required);

    if (sum(minimum) > num.length) {
        return construct(minimum);
    }

    const prefix = [0, 0, 0, 0];

    for (const ch of num) {
        const factors = digitPrimes[Number(ch)];

        for (let j = 0; j < 4; j++) {
            prefix[j] += factors[j];
        }
    }

    let firstZero = num.indexOf("0");

    if (firstZero === -1) {
        firstZero = num.length;

        if (required.every((v, i) => v <= prefix[i])) {
            return num;
        }
    }

    const n = num.length;

    for (let i = n - 1; i >= 0; i--) {
        const d = Number(num[i]);

        for (let j = 0; j < 4; j++) {
            prefix[j] = Math.max(
                0,
                prefix[j] - digitPrimes[d][j]
            );
        }

        if (i > firstZero) continue;

        const space = n - 1 - i;

        for (let bigger = d + 1; bigger <= 9; bigger++) {
            const remaining = subtract(
                subtract(required, prefix),
                digitPrimes[bigger]
            );

            const suffix = toDigits(remaining);
            const needed = sum(suffix);

            if (needed <= space) {
                return (
                    num.slice(0, i) +
                    bigger +
                    "1".repeat(space - needed) +
                    construct(suffix)
                );
            }
        }
    }
    const suffix = construct(minimum);
    return "1".repeat(n + 1 - sum(minimum)) + suffix;
};