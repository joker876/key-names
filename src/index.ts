import { KEY_MAP } from './key-maps.js';

/**
 * Converts a computer-readable key code string to a human-readable string.
 *
 * @param key The key code to convert, e.g. `KeyboardEvent.code` or `KeyboardEvent.key`.
 * Known keys are case-insensitive. For other keys use PascalCase, so that they can be split into words.
 * @param useShort Whether to use the shortened version of the name, if available. Defaults to `true`.
 * @returns The display name of the key.
 *
 * @example
 * keyToString('BracketLeft'); // '['
 * keyToString('BracketLeft', false); // 'Left Bracket'
 */
export function keyToString(key: string, useShort: boolean = true): string {
  const lowerKey = key.toLowerCase();

  // own properties only, so that keys like "constructor" don't match Object.prototype
  if (Object.prototype.hasOwnProperty.call(KEY_MAP, lowerKey)) {
    const match = KEY_MAP[lowerKey];
    if (typeof match == 'string') return match;
    return useShort ? match[0] : match[1];
  }
  //! fallback if none of the predefined matchers were matched
  // single characters are displayed as they are
  if (key.length === 1) return key;
  //display the side nicely
  key = key.replace(/^(.+)(left|right)$/i, '$2 $1');
  //convert from "PascalCase" to "Title Case", keeping acronyms together
  return key
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/([A-Z])([A-Z][a-z])/g, '$1 $2')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/(^| )([a-z])/g, (_, space, char) => space + char.toUpperCase());
}
