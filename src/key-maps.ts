type KeyMap = Record<string, string | [string, string]>;

const RAW_KEY_MAP: { keys: string[]; result: string | [string, string] }[] = [
  { keys: ['tab'], result: 'Tab ↹' },
  { keys: ['enter'], result: '↵ Enter' },
  { keys: ['space', ' ', 'spacebar'], result: ['⎵', '⎵ Space'] },
  { keys: ['home'], result: 'Home' },
  { keys: ['end'], result: 'End' },
  { keys: ['minus'], result: ['-', 'Minus'] },
  { keys: ['equal'], result: ['=', 'Equal'] },
  { keys: ['bracketleft'], result: ['[', 'Left Bracket'] },
  { keys: ['bracketright'], result: [']', 'Right Bracket'] },
  { keys: ['backslash'], result: ['\\', 'Backslash'] },
  { keys: ['semicolon'], result: [';', 'Semicolon'] },
  { keys: ['quote'], result: ["'", 'Quote'] },
  { keys: ['comma'], result: [',', 'Comma'] },
  { keys: ['period'], result: ['.', 'Period'] },
  { keys: ['slash'], result: ['/', 'Slash'] },
  { keys: ['backquote'], result: ['`', 'Backquote'] },
  // arrows
  { keys: ['arrowleft', 'left'], result: ['←', '← Left'] },
  { keys: ['arrowright', 'right'], result: ['→', '→ Right'] },
  { keys: ['arrowup', 'up'], result: ['↑', '↑ Up'] },
  { keys: ['arrowdown', 'down'], result: ['↓', '↓ Down'] },
  // functional keys
  { keys: ['capslock', 'caps'], result: 'Caps Lock' },
  { keys: ['numlock', 'num'], result: 'Num Lock' },
  // modifiers without a side, as reported by KeyboardEvent.key
  { keys: ['shift'], result: 'Shift' },
  { keys: ['ctrl', 'control'], result: ['Ctrl', 'Control'] },
  { keys: ['alt'], result: 'Alt' },
  { keys: ['leftshift', 'shiftleft'], result: ['Shift', 'Left Shift'] },
  { keys: ['rightshift', 'shiftright'], result: 'Right Shift' },
  { keys: ['leftctrl', 'ctrlleft', 'leftcontrol', 'controlleft'], result: ['Ctrl', 'Left Control'] },
  {
    keys: ['rightctrl', 'ctrlright', 'rightcontrol', 'controlright'],
    result: ['Right Ctrl', 'Right Control'],
  },
  { keys: ['cmd', 'command'], result: ['Cmd', 'Command'] },
  { keys: ['option', 'opt'], result: ['Opt', 'Option'] },
  { keys: ['leftalt', 'altleft'], result: ['Alt', 'Left Alt'] },
  { keys: ['altgraph', 'altgr', 'rightalt', 'altright'], result: ['Alt Gr', 'Alt Graph'] },
  { keys: ['escape', 'esc'], result: ['Esc', 'Escape'] },
  { keys: ['insert', 'ins'], result: ['Ins', 'Insert'] },
  { keys: ['delete', 'del'], result: ['Del', 'Delete'] },
  {
    keys: ['windows', 'win', 'meta', 'os', 'leftmeta', 'metaleft', 'leftwin', 'winleft', 'osleft'],
    result: ['⊞ Win', '⊞ Windows'],
  },
  { keys: ['rightmeta', 'metaright', 'rightwin', 'winright', 'osright'], result: ['⊞ Right Win', '⊞ Right Windows'] },
  { keys: ['menu', 'contextmenu'], result: '▤ Menu' },
  { keys: ['backspace', 'back', 'bcksp'], result: ['Bcksp', 'Backspace'] },
  { keys: ['printscreen', 'printsc', 'prtsc'], result: ['Prt Sc', 'Print Screen'] },
  // numpad
  { keys: ['numpaddivide', 'divide'], result: ['Numpad /', 'Numpad Divide'] },
  { keys: ['numpadmultiply', 'multiply'], result: ['Numpad *', 'Numpad Multiply'] },
  { keys: ['numpadadd', 'add'], result: ['Numpad +', 'Numpad Add'] },
  { keys: ['numpadsubtract', 'subtract', 'numpadsubstract', 'substract'], result: ['Numpad -', 'Numpad Subtract'] },
  { keys: ['numpaddecimal', 'decimal'], result: ['Numpad .', 'Numpad Decimal'] },
  { keys: ['numpadequal'], result: ['Numpad =', 'Numpad Equal'] },
  { keys: ['numpadcomma'], result: ['Numpad ,', 'Numpad Comma'] },
  { keys: ['numpadstar'], result: ['Numpad *', 'Numpad Star'] },
  { keys: ['numpadhash'], result: ['Numpad #', 'Numpad Hash'] },
  { keys: ['numpadparenleft'], result: ['Numpad (', 'Numpad Left Parenthesis'] },
  { keys: ['numpadparenright'], result: ['Numpad )', 'Numpad Right Parenthesis'] },
  { keys: ['numpadenter'], result: '↵ Numpad Enter' },
  // volume
  { keys: ['audiovolumemute', 'audiomute', 'volumemute', 'mute'], result: ['Vol. Mute', 'Audio Volume Mute'] },
  { keys: ['audiovolumedown', 'volumedown'], result: ['Vol. Down', 'Audio Volume Down'] },
  { keys: ['audiovolumeup', 'volumeup'], result: ['Vol. Up', 'Audio Volume Up'] },
  // TV keys
  { keys: ['tv3dmode'], result: 'TV 3D Mode' },
  // page keys
  { keys: ['pagedown', 'pgdown'], result: ['Pg Down', 'Page Down'] },
  { keys: ['pageup', 'pgup'], result: ['Pg Up', 'Page Up'] },
];

const PREMADE_KEY_MAP = RAW_KEY_MAP.reduce<KeyMap>((acc, v) => {
  for (const key of v.keys) {
    acc[key] = v.result;
  }
  return acc;
}, {});

// create keys for all the letters
const LETTER_KEY_MAP = 'abcdefghijklmnopqrstuvwxyz'.split('').reduce<KeyMap>((acc, v) => {
  acc[`key${v}`] = v.toUpperCase();
  return acc;
}, {});

// create keys for all the numbers (and numpad numbers)
const DIGIT_KEY_MAP: KeyMap = {};
for (let i = 0; i < 10; i++) {
  const str = i.toString();
  DIGIT_KEY_MAP[`digit${str}`] = str;
  DIGIT_KEY_MAP[`numpad${str}`] = `Numpad ${str}`;
}

// create keys for all function keys (F1, F2, ..., F24)
const F_KEY_MAP: KeyMap = {};
for (let i = 1; i <= 24; i++) {
  const str = i.toString();
  F_KEY_MAP[`f${str}`] = `F${str}`;
}

// multi-word keys that need no special name, listed so that they are recognised regardless of letter case
const MULTI_WORD_KEY_MAP = [
  'Scroll Lock',
  'Fn Lock',
  'Wake Up',
  'Kana Mode',
  'Non Convert',
  'Intl Backslash',
  'Intl Ro',
  'Intl Yen',
  'Numpad Backspace',
  'Numpad Clear',
  'Browser Back',
  'Browser Favorites',
  'Browser Forward',
  'Browser Home',
  'Browser Refresh',
  'Browser Search',
  'Browser Stop',
  'Launch Mail',
  'Media Play Pause',
  'Media Select',
  'Media Stop',
  'Media Track Next',
  'Media Track Previous',
].reduce<KeyMap>((acc, v) => {
  acc[v.replace(/ /g, '').toLowerCase()] = v;
  return acc;
}, {});

export const KEY_MAP: KeyMap = {
  ...PREMADE_KEY_MAP,
  ...LETTER_KEY_MAP,
  ...DIGIT_KEY_MAP,
  ...F_KEY_MAP,
  ...MULTI_WORD_KEY_MAP,
};
