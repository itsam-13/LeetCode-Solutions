/**
 * @param {string} s
 * @param {string[]} words
 * @return {boolean}
 */
var isPrefixString = function (s, words) {
    let index = 0;

    for (const word of words) {
        for (let j = 0; j < word.length; j++) {
            if (index >= s.length || s[index] !== word[j]) {
                return false;
            }
            index++;
        }

        if (index === s.length) return true;
    }
    return false;
};