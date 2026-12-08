"use strict";

/**
 * emojiUnicode
 * Get the unicode code of an emoji in base 16.
 *
 * @name emojiUnicode
 * @function
 * @param {String} input The emoji character.
 * @returns {String} The base 16 unicode code.
 */
function emojiUnicode (input) {
    return emojiUnicode.raw(input).split(' ').map(val => parseInt(val).toString(16)).join(' ')
}

/**
 * emojiunicode.raw
 * Get the unicode code points of an emoji in base 16.
 *
 * @name emojiunicode.raw
 * @function
 * @param {String} input The emoji character.
 * @returns {String} The unicode code points.
 */
emojiUnicode.raw = function (input) {
    if (input.length === 1) {
        return input.charCodeAt(0).toString();
    }
    else if (input.length > 1) {
        const pairs = [];
        for (var i = 0; i < input.length; i++) {
            if (
                // high surrogate
                input.charCodeAt(i) >= 0xd800 && input.charCodeAt(i) <= 0xdbff
            ) {
                if (
                    input.charCodeAt(i + 1) >= 0xdc00 && input.charCodeAt(i + 1) <= 0xdfff
                ) {
                    // low surrogate
                    pairs.push(
                        (input.charCodeAt(i) - 0xd800) * 0x400
                      + (input.charCodeAt(i + 1) - 0xdc00) + 0x10000
                    );
                }
            } else if (input.charCodeAt(i) < 0xd800 || input.charCodeAt(i) > 0xdfff) {
                // modifiers and joiners
                pairs.push(input.charCodeAt(i))
            }
        }
        return pairs.join(' ');
    }

    return '';
};

/**
 * emojiUnicode.standard
 * Get the unicode code points of an emoji in the standard format used by
 * the Unicode charts (e.g. `U+00A9 U+FE0F`): uppercase, prefixed with `U+`
 * and padded with zeros to at least four hex digits.
 *
 * @name emojiUnicode.standard
 * @function
 * @param {String} input The emoji character.
 * @returns {String} The unicode code points in standard format.
 */
emojiUnicode.standard = function (input) {
    const raw = emojiUnicode.raw(input);
    if (!raw) {
        return '';
    }
    return raw.split(' ').map(val => {
        let hex = parseInt(val).toString(16).toUpperCase();
        while (hex.length < 4) {
            hex = '0' + hex;
        }
        return 'U+' + hex;
    }).join(' ');
};

module.exports = emojiUnicode;
