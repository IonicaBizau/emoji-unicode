## Documentation

You can see below the API reference of this module.

### `emojiUnicode(input)` <sup><small><kbd>function</kbd></small></sup>

Get the unicode code of an emoji in base 16.

#### Params
- **String** `input`: The emoji character.

#### Return
- **String** The base 16 unicode code.

### `emojiunicode.raw(input)` <sup><small><kbd>function</kbd></small></sup>

Get the unicode code points of an emoji in base 16.

#### Params
- **String** `input`: The emoji character.

#### Return
- **String** The unicode code points.

### `emojiUnicode.standard(input)` <sup><small><kbd>function</kbd></small></sup>

Get the unicode code points of an emoji in the standard format used by the Unicode charts (e.g. `U+00A9 U+FE0F`): uppercase, prefixed with `U+` and padded with zeros to at least four hex digits.

#### Params
- **String** `input`: The emoji character.

#### Return
- **String** The unicode code points in standard format.

