import { keyToString } from './index.js';
import { KEY_MAP } from './key-maps.js';

// Expected names are written out literally on purpose. Do not derive them from KEY_MAP,
// otherwise mistakes in the map cannot be detected.

/** [key names, short form, long form (if different from the short form)] */
type Row = [keys: string[], short: string, long?: string];

const MAPPED_KEYS: Record<string, Row[]> = {
  'whitespace and editing': [
    [['Tab'], 'Tab ↹'],
    [['Enter'], '↵ Enter'],
    [['Space', ' ', 'Spacebar'], '⎵', '⎵ Space'],
    [['Backspace', 'Back', 'Bcksp'], 'Bcksp', 'Backspace'],
    [['Insert', 'Ins'], 'Ins', 'Insert'],
    [['Delete', 'Del'], 'Del', 'Delete'],
    [['Escape', 'Esc'], 'Esc', 'Escape'],
  ],
  punctuation: [
    [['Minus'], '-', 'Minus'],
    [['Equal'], '=', 'Equal'],
    [['BracketLeft'], '[', 'Left Bracket'],
    [['BracketRight'], ']', 'Right Bracket'],
    [['Backslash'], '\\', 'Backslash'],
    [['Semicolon'], ';', 'Semicolon'],
    [['Quote'], "'", 'Quote'],
    [['Comma'], ',', 'Comma'],
    [['Period'], '.', 'Period'],
    [['Slash'], '/', 'Slash'],
    [['Backquote'], '`', 'Backquote'],
  ],
  navigation: [
    [['Home'], 'Home'],
    [['End'], 'End'],
    [['PageDown', 'PgDown'], 'Pg Down', 'Page Down'],
    [['PageUp', 'PgUp'], 'Pg Up', 'Page Up'],
    [['ArrowLeft', 'Left'], '←', '← Left'],
    [['ArrowRight', 'Right'], '→', '→ Right'],
    [['ArrowUp', 'Up'], '↑', '↑ Up'],
    [['ArrowDown', 'Down'], '↓', '↓ Down'],
  ],
  modifiers: [
    [['Shift'], 'Shift'],
    [['Control', 'Ctrl'], 'Ctrl', 'Control'],
    [['Alt'], 'Alt'],
    [['ShiftLeft', 'LeftShift'], 'Shift', 'Left Shift'],
    [['ShiftRight', 'RightShift'], 'Right Shift'],
    [['ControlLeft', 'LeftControl', 'CtrlLeft', 'LeftCtrl'], 'Ctrl', 'Left Control'],
    [['ControlRight', 'RightControl', 'CtrlRight', 'RightCtrl'], 'Right Ctrl', 'Right Control'],
    [['AltLeft', 'LeftAlt'], 'Alt', 'Left Alt'],
    [['AltRight', 'RightAlt', 'AltGraph', 'AltGr'], 'Alt Gr', 'Alt Graph'],
    [
      ['MetaLeft', 'LeftMeta', 'Meta', 'OSLeft', 'OS', 'Windows', 'Win', 'WinLeft', 'LeftWin'],
      '⊞ Win',
      '⊞ Windows',
    ],
    [['MetaRight', 'RightMeta', 'OSRight', 'WinRight', 'RightWin'], '⊞ Right Win', '⊞ Right Windows'],
    [['Cmd', 'Command'], 'Cmd', 'Command'],
    [['Option', 'Opt'], 'Opt', 'Option'],
  ],
  'locks and system': [
    [['CapsLock', 'Caps'], 'Caps Lock'],
    [['NumLock', 'Num'], 'Num Lock'],
    [['ScrollLock'], 'Scroll Lock'],
    [['FnLock'], 'Fn Lock'],
    [['ContextMenu', 'Menu'], '▤ Menu'],
    [['PrintScreen', 'PrintSc', 'PrtSc'], 'Prt Sc', 'Print Screen'],
    [['WakeUp'], 'Wake Up'],
  ],
  letters: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((v): Row => [[`Key${v}`], v]),
  digits: '0123456789'.split('').map((v): Row => [[`Digit${v}`], v]),
  'function keys': Array.from({ length: 24 }, (_, i): Row => [[`F${i + 1}`], `F${i + 1}`]),
  numpad: [
    ...'0123456789'.split('').map((v): Row => [[`Numpad${v}`], `Numpad ${v}`]),
    [['NumpadDivide', 'Divide'], 'Numpad /', 'Numpad Divide'],
    [['NumpadMultiply', 'Multiply'], 'Numpad *', 'Numpad Multiply'],
    [['NumpadAdd', 'Add'], 'Numpad +', 'Numpad Add'],
    // the misspelled names are kept for backwards compatibility
    [['NumpadSubtract', 'Subtract', 'NumpadSubstract', 'Substract'], 'Numpad -', 'Numpad Subtract'],
    [['NumpadDecimal', 'Decimal'], 'Numpad .', 'Numpad Decimal'],
    [['NumpadEqual'], 'Numpad =', 'Numpad Equal'],
    [['NumpadComma'], 'Numpad ,', 'Numpad Comma'],
    [['NumpadStar'], 'Numpad *', 'Numpad Star'],
    [['NumpadHash'], 'Numpad #', 'Numpad Hash'],
    [['NumpadParenLeft'], 'Numpad (', 'Numpad Left Parenthesis'],
    [['NumpadParenRight'], 'Numpad )', 'Numpad Right Parenthesis'],
    [['NumpadEnter'], '↵ Numpad Enter'],
    [['NumpadBackspace'], 'Numpad Backspace'],
    [['NumpadClear'], 'Numpad Clear'],
  ],
  'volume and media': [
    [['AudioVolumeMute', 'AudioMute', 'VolumeMute', 'Mute'], 'Vol. Mute', 'Audio Volume Mute'],
    [['AudioVolumeDown', 'VolumeDown'], 'Vol. Down', 'Audio Volume Down'],
    [['AudioVolumeUp', 'VolumeUp'], 'Vol. Up', 'Audio Volume Up'],
    [['MediaPlayPause'], 'Media Play Pause'],
    [['MediaSelect'], 'Media Select'],
    [['MediaStop'], 'Media Stop'],
    [['MediaTrackNext'], 'Media Track Next'],
    [['MediaTrackPrevious'], 'Media Track Previous'],
    [['TV3DMode'], 'TV 3D Mode'],
  ],
  'browser and launch': [
    [['BrowserBack'], 'Browser Back'],
    [['BrowserFavorites'], 'Browser Favorites'],
    [['BrowserForward'], 'Browser Forward'],
    [['BrowserHome'], 'Browser Home'],
    [['BrowserRefresh'], 'Browser Refresh'],
    [['BrowserSearch'], 'Browser Search'],
    [['BrowserStop'], 'Browser Stop'],
    [['LaunchMail'], 'Launch Mail'],
  ],
  international: [
    [['IntlBackslash'], 'Intl Backslash'],
    [['IntlRo'], 'Intl Ro'],
    [['IntlYen'], 'Intl Yen'],
    [['KanaMode'], 'Kana Mode'],
    [['NonConvert'], 'Non Convert'],
  ],
};

/** Standard keys without an entry in KEY_MAP, by their expected name. The key is the name without spaces. */
const UNMAPPED_KEYS: Record<string, string[]> = {
  'international and input method': [
    'Lang1', 'Lang2', 'Lang3', 'Lang4', 'Lang5', 'Convert', 'Hiragana', 'Katakana', 'Hiragana Katakana',
    'Hankaku', 'Zenkaku', 'Zenkaku Hankaku', 'Romaji', 'Eisu', 'Kanji Mode', 'Hangul Mode', 'Hanja Mode',
    'Junja Mode', 'Final Mode', 'Mode Change', 'Code Input', 'Compose', 'Dead', 'Process', 'Alphanumeric',
    'All Candidates', 'Next Candidate', 'Previous Candidate', 'Single Candidate',
    'Group First', 'Group Last', 'Group Next', 'Group Previous',
  ],
  'editing and system': [
    'Help', 'Pause', 'Fn', 'Hyper', 'Super', 'Turbo', 'Symbol', 'Symbol Lock', 'Abort', 'Resume', 'Suspend',
    'Again', 'Copy', 'Cut', 'Find', 'Open', 'Paste', 'Props', 'Select', 'Undo', 'Redo', 'Clear', 'Cr Sel',
    'Ex Sel', 'Erase Eof', 'Accept', 'Attn', 'Cancel', 'Execute', 'Finish', 'Play', 'Zoom In', 'Zoom Out',
    'Zoom Toggle', 'New', 'Close', 'Print', 'Save', 'Spell Check', 'Unidentified', 'Power', 'Sleep', 'Standby',
    'Eject', 'Brightness Down', 'Brightness Up', 'Display Toggle Int Ext', 'Keyboard Layout Select',
    'Privacy Screen Toggle', 'Select Task', 'Show All Windows',
  ],
  numpad: [
    'Numpad Clear Entry', 'Numpad Memory Add', 'Numpad Memory Clear', 'Numpad Memory Recall',
    'Numpad Memory Store', 'Numpad Memory Subtract',
  ],
  'media and audio': [
    'Media Play', 'Media Pause', 'Media Record', 'Media Rewind', 'Media Fast Forward', 'Channel Down',
    'Channel Up', 'Microphone Toggle', 'Microphone Mute Toggle', 'Microphone Volume Down',
    'Microphone Volume Mute', 'Microphone Volume Up', 'Speech Correction List', 'Speech Input Toggle',
    'TV', 'TV Input', 'TV Power', 'AVR Input', 'DVR', 'Guide', 'Info', 'Settings', 'Subtitle', 'Teletext',
    'Video Mode Next', 'Wink',
  ],
  'mail, launch and phone': [
    'Mail Forward', 'Mail Reply', 'Mail Send', 'Launch App1', 'Launch App2', 'Launch Assistant',
    'Launch Calculator', 'Launch Calendar', 'Launch Contacts', 'Launch Control Panel', 'Launch Media Player',
    'Launch Music Player', 'Launch My Computer', 'Launch Phone', 'Launch Screen Saver', 'Launch Spreadsheet',
    'Launch Web Browser', 'Launch Web Cam', 'Launch Word Processor', 'App Switch', 'Call', 'End Call', 'Camera',
    'Camera Focus', 'Go Back', 'Go Home', 'Headset Hook', 'Last Number Redial', 'Notification', 'Manner Mode',
    'Voice Dial', 'Soft1', 'Soft2', 'Soft3', 'Soft4',
  ],
};

describe('keyToString - Mapped keys', () => {
  for (const [group, rows] of Object.entries(MAPPED_KEYS)) {
    describe(group, () => {
      for (const [keys, short, long = short] of rows) {
        for (const key of keys) {
          it(`"${key}" should be "${short}" / "${long}"`, () => {
            for (const variant of [key, key.toLowerCase(), key.toUpperCase()]) {
              expect(keyToString(variant)).withContext(`${variant} (default)`).toBe(short);
              expect(keyToString(variant, true)).withContext(`${variant} (short form)`).toBe(short);
              expect(keyToString(variant, false)).withContext(`${variant} (long form)`).toBe(long);
            }
          });
        }
      }
    });
  }

  it('should cover every key in KEY_MAP', () => {
    const rows = Object.values(MAPPED_KEYS).reduce<Row[]>((acc, v) => acc.concat(v), []);
    const tested = new Set<string>();
    for (const [keys] of rows) {
      for (const key of keys) tested.add(key.toLowerCase());
    }
    expect(Object.keys(KEY_MAP).filter(key => !tested.has(key))).toEqual([]);
  });
});

describe('keyToString - Unmapped standard keys', () => {
  for (const [group, names] of Object.entries(UNMAPPED_KEYS)) {
    describe(group, () => {
      for (const name of names) {
        const key = name.replace(/ /g, '');
        it(`"${key}" should be "${name}"`, () => {
          expect(keyToString(key)).toBe(name);
          expect(keyToString(key, false)).toBe(name);
        });
      }
    });
  }
});

describe('keyToString - Printable characters', () => {
  it('should leave every printable ASCII character except space unchanged', () => {
    for (let code = 0x21; code <= 0x7e; code++) {
      const char = String.fromCharCode(code);
      expect(keyToString(char)).toBe(char);
      expect(keyToString(char, false)).toBe(char);
    }
  });
  it('should leave non-ASCII characters unchanged', () => {
    for (const char of ['ą', 'Ł', 'é', 'ß', 'ñ', '€', 'я', 'あ']) {
      expect(keyToString(char)).toBe(char);
    }
  });
});
