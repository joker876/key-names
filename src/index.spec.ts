import { keyToString } from './index.js';
import { KEY_MAP } from './key-maps.js';

function _toSarcasmCase(input: string): string {
  return input
    .split('')
    .map((char, index) => (index % 2 === 0 ? char.toLowerCase() : char.toUpperCase()))
    .join('');
}

describe('keyToString - KEY_MAP Tests', () => {
  it('should correctly map every key in KEY_MAP', () => {
    for (const [key, value] of Object.entries(KEY_MAP)) {
      if (typeof value === 'string') {
        expect(keyToString(key, true)).withContext(`Failed for key: ${key} (short form)`).toBe(value);
        expect(keyToString(key, false)).withContext(`Failed for key: ${key} (long form)`).toBe(value);
      } else if (Array.isArray(value)) {
        const [shortForm, longForm] = value;
        expect(keyToString(key, true)).withContext(`Failed for key: ${key} (short form)`).toBe(shortForm);
        expect(keyToString(key, false)).withContext(`Failed for key: ${key} (long form)`).toBe(longForm);
      }
    }
  });
  it('should correctly map every key in KEY_MAP, but in UPPER CASE', () => {
    for (const [key, value] of Object.entries(KEY_MAP)) {
      if (typeof value === 'string') {
        expect(keyToString(key.toUpperCase(), true)).withContext(`Failed for key: ${key} (short form)`).toBe(value);
        expect(keyToString(key.toUpperCase(), false)).withContext(`Failed for key: ${key} (long form)`).toBe(value);
      } else if (Array.isArray(value)) {
        const [shortForm, longForm] = value;
        expect(keyToString(key.toUpperCase(), true)).withContext(`Failed for key: ${key} (short form)`).toBe(shortForm);
        expect(keyToString(key.toUpperCase(), false)).withContext(`Failed for key: ${key} (long form)`).toBe(longForm);
      }
    }
  });
  it('should correctly map every key in KEY_MAP, but in SaRcAsM CaSe', () => {
    for (const [key, value] of Object.entries(KEY_MAP)) {
      if (typeof value === 'string') {
        expect(keyToString(_toSarcasmCase(key), true))
          .withContext(`Failed for key: ${key} (short form)`)
          .toBe(value);
        expect(keyToString(_toSarcasmCase(key), false))
          .withContext(`Failed for key: ${key} (long form)`)
          .toBe(value);
      } else if (Array.isArray(value)) {
        const [shortForm, longForm] = value;
        expect(keyToString(_toSarcasmCase(key), true))
          .withContext(`Failed for key: ${key} (short form)`)
          .toBe(shortForm);
        expect(keyToString(_toSarcasmCase(key), false))
          .withContext(`Failed for key: ${key} (long form)`)
          .toBe(longForm);
      }
    }
  });
});

describe('keyToString - Function Keys', () => {
  it('should keep the "F" prefix for F1-F24', () => {
    for (let i = 1; i <= 24; i++) {
      expect(keyToString(`F${i}`)).toBe(`F${i}`);
      expect(keyToString(`f${i}`, false)).toBe(`F${i}`);
    }
  });
});

describe('keyToString - Numpad Operators', () => {
  it('should recognise the "NumpadSubtract" key code', () => {
    expect(keyToString('NumpadSubtract')).toBe('Numpad -');
    expect(keyToString('NumpadSubtract', false)).toBe('Numpad Subtract');
  });
  it('should include "Numpad" in both forms of every numpad key', () => {
    for (const key of Object.keys(KEY_MAP).filter(v => v.startsWith('numpad'))) {
      expect(keyToString(key)).toContain('Numpad');
      expect(keyToString(key, false)).toContain('Numpad');
    }
  });
  it('should use symbols for the remaining numpad keys', () => {
    expect(keyToString('NumpadEqual')).toBe('Numpad =');
    expect(keyToString('NumpadComma')).toBe('Numpad ,');
    expect(keyToString('NumpadParenLeft')).toBe('Numpad (');
    expect(keyToString('NumpadParenRight')).toBe('Numpad )');
  });
});

describe('keyToString - Special Cases', () => {
  it('should handle the space character', () => {
    expect(keyToString(' ')).toBe('⎵');
    expect(keyToString(' ', false)).toBe('⎵ Space');
  });
  it('should name the Windows keys consistently', () => {
    for (const key of ['Meta', 'MetaLeft', 'OSLeft']) {
      expect(keyToString(key)).toBe('⊞ Win');
    }
    for (const key of ['MetaRight', 'OSRight']) {
      expect(keyToString(key)).toBe('⊞ Right Win');
      expect(keyToString(key, false)).toBe('⊞ Right Windows');
    }
  });
  it('should not match properties inherited from Object.prototype', () => {
    expect(keyToString('constructor')).toBe('Constructor');
    expect(keyToString('__proto__')).toBe('__proto__');
  });
  it('should recognise multi-word keys regardless of case', () => {
    expect(keyToString('ScrollLock')).toBe('Scroll Lock');
    expect(keyToString('scrolllock')).toBe('Scroll Lock');
  });
  it('should leave single characters unchanged', () => {
    expect(keyToString('a')).toBe('a');
    expect(keyToString('A')).toBe('A');
    expect(keyToString('/')).toBe('/');
  });
});

describe('keyToString - Fallback Path', () => {
  it('should handle keys with "left"', () => {
    const result = keyToString('EscapeLeft');
    expect(result).toBe('Left Escape');
  });
  it('should handle keys with "right"', () => {
    const result = keyToString('HyperRight');
    expect(result).toBe('Right Hyper');
  });
  it('should only move "left" or "right" from the end of the key', () => {
    expect(keyToString('BrightnessLeft')).toBe('Left Brightness');
  });
  it('should capitalize lowercase keys', () => {
    expect(keyToString('whatever')).toBe('Whatever');
    expect(keyToString('hyperleft')).toBe('Left Hyper');
  });
  it('should keep acronyms together', () => {
    expect(keyToString('TVInput')).toBe('TV Input');
  });
  it('should convert PascalCase to Title Case when no "left" or "right" is present', () => {
    const result = keyToString('HomePage');
    expect(result).toBe('Home Page');
  });
  it('should handle mixed case input with "left" and "right" not at the end', () => {
    const result = keyToString('KeyRightHome');
    expect(result).toBe('Key Right Home');
  });
  it('should handle input without "left" or "right" and apply Title Case', () => {
    const result = keyToString('SomeRandomKey');
    expect(result).toBe('Some Random Key');
  });
  it('should handle single-word PascalCase keys', () => {
    const result = keyToString('Whatever');
    expect(result).toBe('Whatever');
  });
  it('should handle already formatted Title Case keys', () => {
    const result = keyToString('Space Bar');
    expect(result).toBe('Space Bar');
  });
});
