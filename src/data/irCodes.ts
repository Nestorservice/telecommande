// Base de données des codes IR pour chaque marque
// Protocoles: NEC (38kHz), Samsung (38kHz), SIRC-12 (40kHz)
// Format des motifs: microsecondes alternées mark/space

import { encodeNEC, encodeSamsung, encodeSIRC12 } from '../utils/irConverter';

export interface IRCode {
  frequency: number;
  pattern: number[];
}

export interface TVCodes {
  power: IRCode;
  volumeUp: IRCode;
  volumeDown: IRCode;
  mute: IRCode;
  channelUp: IRCode;
  channelDown: IRCode;
  input: IRCode;
  menu: IRCode;
  ok: IRCode;
  back: IRCode;
  up: IRCode;
  down: IRCode;
  left: IRCode;
  right: IRCode;
  home: IRCode;
  num0: IRCode;
  num1: IRCode;
  num2: IRCode;
  num3: IRCode;
  num4: IRCode;
  num5: IRCode;
  num6: IRCode;
  num7: IRCode;
  num8: IRCode;
  num9: IRCode;
}

export interface DecoderCodes {
  power: IRCode;
  ok: IRCode;
  back: IRCode;
  home: IRCode;
  menu: IRCode;
  guide: IRCode;
  record: IRCode;
  rewind: IRCode;
  playPause: IRCode;
  fastForward: IRCode;
  stop: IRCode;
  up: IRCode;
  down: IRCode;
  left: IRCode;
  right: IRCode;
  num0: IRCode;
  num1: IRCode;
  num2: IRCode;
  num3: IRCode;
  num4: IRCode;
  num5: IRCode;
  num6: IRCode;
  num7: IRCode;
  num8: IRCode;
  num9: IRCode;
}

function nec(addr: number, cmd: number): IRCode {
  return { frequency: 38000, pattern: encodeNEC(addr, cmd) };
}

function samsung(addr: number, cmd: number): IRCode {
  return { frequency: 38000, pattern: encodeSamsung(addr, cmd) };
}

function sony(cmd: number, dev: number): IRCode {
  return { frequency: 40000, pattern: encodeSIRC12(cmd, dev) };
}

// ─── Samsung TV ─────────────────────────────────────────────────────────────
// Protocole Samsung, adresse 0x07 (modeles courants)
const SAMSUNG_ADDR = 0x07;
const samsungTV: TVCodes = {
  power:      samsung(SAMSUNG_ADDR, 0x02),
  input:      samsung(SAMSUNG_ADDR, 0x01),
  volumeUp:   samsung(SAMSUNG_ADDR, 0x07),
  volumeDown: samsung(SAMSUNG_ADDR, 0x0b),
  mute:       samsung(SAMSUNG_ADDR, 0x0f),
  channelUp:  samsung(SAMSUNG_ADDR, 0x12),
  channelDown:samsung(SAMSUNG_ADDR, 0x10),
  menu:       samsung(SAMSUNG_ADDR, 0x1a),
  ok:         samsung(SAMSUNG_ADDR, 0x68),
  back:       samsung(SAMSUNG_ADDR, 0x58),
  up:         samsung(SAMSUNG_ADDR, 0x60),
  down:       samsung(SAMSUNG_ADDR, 0x61),
  left:       samsung(SAMSUNG_ADDR, 0x65),
  right:      samsung(SAMSUNG_ADDR, 0x62),
  home:       samsung(SAMSUNG_ADDR, 0x79),
  num0:       samsung(SAMSUNG_ADDR, 0x11),
  num1:       samsung(SAMSUNG_ADDR, 0x04),
  num2:       samsung(SAMSUNG_ADDR, 0x05),
  num3:       samsung(SAMSUNG_ADDR, 0x06),
  num4:       samsung(SAMSUNG_ADDR, 0x08),
  num5:       samsung(SAMSUNG_ADDR, 0x09),
  num6:       samsung(SAMSUNG_ADDR, 0x0a),
  num7:       samsung(SAMSUNG_ADDR, 0x0c),
  num8:       samsung(SAMSUNG_ADDR, 0x0d),
  num9:       samsung(SAMSUNG_ADDR, 0x0e),
};

// ─── LG TV ──────────────────────────────────────────────────────────────────
// Protocole NEC, adresse 0x04
const LG_ADDR = 0x04;
const lgTV: TVCodes = {
  power:      nec(LG_ADDR, 0x08),
  volumeUp:   nec(LG_ADDR, 0x02),
  volumeDown: nec(LG_ADDR, 0x03),
  mute:       nec(LG_ADDR, 0x09),
  channelUp:  nec(LG_ADDR, 0x00),
  channelDown:nec(LG_ADDR, 0x01),
  input:      nec(LG_ADDR, 0x0b),
  menu:       nec(LG_ADDR, 0x43),
  ok:         nec(LG_ADDR, 0x44),
  back:       nec(LG_ADDR, 0x28),
  up:         nec(LG_ADDR, 0x40),
  down:       nec(LG_ADDR, 0x41),
  left:       nec(LG_ADDR, 0x07),
  right:      nec(LG_ADDR, 0x06),
  home:       nec(LG_ADDR, 0x3d),
  num0:       nec(LG_ADDR, 0x10),
  num1:       nec(LG_ADDR, 0x11),
  num2:       nec(LG_ADDR, 0x12),
  num3:       nec(LG_ADDR, 0x13),
  num4:       nec(LG_ADDR, 0x14),
  num5:       nec(LG_ADDR, 0x15),
  num6:       nec(LG_ADDR, 0x16),
  num7:       nec(LG_ADDR, 0x17),
  num8:       nec(LG_ADDR, 0x18),
  num9:       nec(LG_ADDR, 0x19),
};

// ─── Sony TV ────────────────────────────────────────────────────────────────
// Protocole SIRC-12, peripherique 0x01 (TV Sony standard)
const SONY_DEV = 0x01;
const sonyTV: TVCodes = {
  power:      sony(0x15, SONY_DEV),
  volumeUp:   sony(0x12, SONY_DEV),
  volumeDown: sony(0x13, SONY_DEV),
  mute:       sony(0x14, SONY_DEV),
  channelUp:  sony(0x10, SONY_DEV),
  channelDown:sony(0x11, SONY_DEV),
  input:      sony(0x25, SONY_DEV),
  menu:       sony(0x60, SONY_DEV),
  ok:         sony(0x65, SONY_DEV),
  back:       sony(0x6d, SONY_DEV),
  up:         sony(0x74, SONY_DEV),
  down:       sony(0x75, SONY_DEV),
  left:       sony(0x34, SONY_DEV),
  right:      sony(0x33, SONY_DEV),
  home:       sony(0x70, SONY_DEV),
  num0:       sony(0x00, SONY_DEV),
  num1:       sony(0x01, SONY_DEV),
  num2:       sony(0x02, SONY_DEV),
  num3:       sony(0x03, SONY_DEV),
  num4:       sony(0x04, SONY_DEV),
  num5:       sony(0x05, SONY_DEV),
  num6:       sony(0x06, SONY_DEV),
  num7:       sony(0x07, SONY_DEV),
  num8:       sony(0x08, SONY_DEV),
  num9:       sony(0x09, SONY_DEV),
};

// ─── Toshiba TV ─────────────────────────────────────────────────────────────
// Protocole NEC, adresse 0x02
const TOSHIBA_ADDR = 0x02;
const toshibaTV: TVCodes = {
  power:      nec(TOSHIBA_ADDR, 0x12),
  volumeUp:   nec(TOSHIBA_ADDR, 0x1a),
  volumeDown: nec(TOSHIBA_ADDR, 0x1e),
  mute:       nec(TOSHIBA_ADDR, 0x16),
  channelUp:  nec(TOSHIBA_ADDR, 0x1c),
  channelDown:nec(TOSHIBA_ADDR, 0x18),
  input:      nec(TOSHIBA_ADDR, 0x1b),
  menu:       nec(TOSHIBA_ADDR, 0x5f),
  ok:         nec(TOSHIBA_ADDR, 0x5a),
  back:       nec(TOSHIBA_ADDR, 0x59),
  up:         nec(TOSHIBA_ADDR, 0x50),
  down:       nec(TOSHIBA_ADDR, 0x54),
  left:       nec(TOSHIBA_ADDR, 0x51),
  right:      nec(TOSHIBA_ADDR, 0x53),
  home:       nec(TOSHIBA_ADDR, 0x63),
  num0:       nec(TOSHIBA_ADDR, 0x20),
  num1:       nec(TOSHIBA_ADDR, 0x21),
  num2:       nec(TOSHIBA_ADDR, 0x22),
  num3:       nec(TOSHIBA_ADDR, 0x23),
  num4:       nec(TOSHIBA_ADDR, 0x24),
  num5:       nec(TOSHIBA_ADDR, 0x25),
  num6:       nec(TOSHIBA_ADDR, 0x26),
  num7:       nec(TOSHIBA_ADDR, 0x27),
  num8:       nec(TOSHIBA_ADDR, 0x28),
  num9:       nec(TOSHIBA_ADDR, 0x29),
};

// ─── Hisense TV ─────────────────────────────────────────────────────────────
// Protocole NEC, adresse 0x00
const HISENSE_ADDR = 0x00;
const hisenseTV: TVCodes = {
  power:      nec(HISENSE_ADDR, 0x1b),
  volumeUp:   nec(HISENSE_ADDR, 0x03),
  volumeDown: nec(HISENSE_ADDR, 0x0c),
  mute:       nec(HISENSE_ADDR, 0x48),
  channelUp:  nec(HISENSE_ADDR, 0x1f),
  channelDown:nec(HISENSE_ADDR, 0x10),
  input:      nec(HISENSE_ADDR, 0x0a),
  menu:       nec(HISENSE_ADDR, 0x08),
  ok:         nec(HISENSE_ADDR, 0x57),
  back:       nec(HISENSE_ADDR, 0x0e),
  up:         nec(HISENSE_ADDR, 0x50),
  down:       nec(HISENSE_ADDR, 0x1d),
  left:       nec(HISENSE_ADDR, 0x11),
  right:      nec(HISENSE_ADDR, 0x07),
  home:       nec(HISENSE_ADDR, 0x0f),
  num0:       nec(HISENSE_ADDR, 0x19),
  num1:       nec(HISENSE_ADDR, 0x1c),
  num2:       nec(HISENSE_ADDR, 0x40),
  num3:       nec(HISENSE_ADDR, 0x42),
  num4:       nec(HISENSE_ADDR, 0x44),
  num5:       nec(HISENSE_ADDR, 0x46),
  num6:       nec(HISENSE_ADDR, 0x5a),
  num7:       nec(HISENSE_ADDR, 0x4c),
  num8:       nec(HISENSE_ADDR, 0x4e),
  num9:       nec(HISENSE_ADDR, 0x5e),
};

// ─── TCL TV ─────────────────────────────────────────────────────────────────
// Protocole NEC, adresse 0x22
const TCL_ADDR = 0x22;
const tclTV: TVCodes = {
  power:      nec(TCL_ADDR, 0x25),
  volumeUp:   nec(TCL_ADDR, 0x05),
  volumeDown: nec(TCL_ADDR, 0x15),
  mute:       nec(TCL_ADDR, 0x45),
  channelUp:  nec(TCL_ADDR, 0x01),
  channelDown:nec(TCL_ADDR, 0x11),
  input:      nec(TCL_ADDR, 0x09),
  menu:       nec(TCL_ADDR, 0x41),
  ok:         nec(TCL_ADDR, 0x57),
  back:       nec(TCL_ADDR, 0x43),
  up:         nec(TCL_ADDR, 0x50),
  down:       nec(TCL_ADDR, 0x54),
  left:       nec(TCL_ADDR, 0x51),
  right:      nec(TCL_ADDR, 0x53),
  home:       nec(TCL_ADDR, 0x4c),
  num0:       nec(TCL_ADDR, 0x00),
  num1:       nec(TCL_ADDR, 0x04),
  num2:       nec(TCL_ADDR, 0x08),
  num3:       nec(TCL_ADDR, 0x0c),
  num4:       nec(TCL_ADDR, 0x10),
  num5:       nec(TCL_ADDR, 0x14),
  num6:       nec(TCL_ADDR, 0x18),
  num7:       nec(TCL_ADDR, 0x1c),
  num8:       nec(TCL_ADDR, 0x20),
  num9:       nec(TCL_ADDR, 0x24),
};

// ─── Skyworth TV ─────────────────────────────────────────────────────────────
// Protocole NEC, adresse 0x59
const SKYWORTH_ADDR = 0x59;
const skyworthTV: TVCodes = {
  power:      nec(SKYWORTH_ADDR, 0x45),
  volumeUp:   nec(SKYWORTH_ADDR, 0x40),
  volumeDown: nec(SKYWORTH_ADDR, 0x44),
  mute:       nec(SKYWORTH_ADDR, 0x41),
  channelUp:  nec(SKYWORTH_ADDR, 0x48),
  channelDown:nec(SKYWORTH_ADDR, 0x42),
  input:      nec(SKYWORTH_ADDR, 0x3c),
  menu:       nec(SKYWORTH_ADDR, 0x07),
  ok:         nec(SKYWORTH_ADDR, 0x0d),
  back:       nec(SKYWORTH_ADDR, 0x46),
  up:         nec(SKYWORTH_ADDR, 0x04),
  down:       nec(SKYWORTH_ADDR, 0x08),
  left:       nec(SKYWORTH_ADDR, 0x06),
  right:      nec(SKYWORTH_ADDR, 0x02),
  home:       nec(SKYWORTH_ADDR, 0x5b),
  num0:       nec(SKYWORTH_ADDR, 0x1f),
  num1:       nec(SKYWORTH_ADDR, 0x1c),
  num2:       nec(SKYWORTH_ADDR, 0x1d),
  num3:       nec(SKYWORTH_ADDR, 0x1e),
  num4:       nec(SKYWORTH_ADDR, 0x18),
  num5:       nec(SKYWORTH_ADDR, 0x19),
  num6:       nec(SKYWORTH_ADDR, 0x1a),
  num7:       nec(SKYWORTH_ADDR, 0x14),
  num8:       nec(SKYWORTH_ADDR, 0x15),
  num9:       nec(SKYWORTH_ADDR, 0x16),
};

// ─── Panasonic TV ────────────────────────────────────────────────────────────
// Protocole NEC, adresse 0x40
const PANASONIC_ADDR = 0x40;
const panasonicTV: TVCodes = {
  power:      nec(PANASONIC_ADDR, 0x3d),
  volumeUp:   nec(PANASONIC_ADDR, 0x30),
  volumeDown: nec(PANASONIC_ADDR, 0x31),
  mute:       nec(PANASONIC_ADDR, 0x3c),
  channelUp:  nec(PANASONIC_ADDR, 0x24),
  channelDown:nec(PANASONIC_ADDR, 0x25),
  input:      nec(PANASONIC_ADDR, 0x2b),
  menu:       nec(PANASONIC_ADDR, 0x3a),
  ok:         nec(PANASONIC_ADDR, 0x3e),
  back:       nec(PANASONIC_ADDR, 0x3f),
  up:         nec(PANASONIC_ADDR, 0x38),
  down:       nec(PANASONIC_ADDR, 0x39),
  left:       nec(PANASONIC_ADDR, 0x36),
  right:      nec(PANASONIC_ADDR, 0x37),
  home:       nec(PANASONIC_ADDR, 0x49),
  num0:       nec(PANASONIC_ADDR, 0x08),
  num1:       nec(PANASONIC_ADDR, 0x09),
  num2:       nec(PANASONIC_ADDR, 0x0a),
  num3:       nec(PANASONIC_ADDR, 0x0b),
  num4:       nec(PANASONIC_ADDR, 0x0c),
  num5:       nec(PANASONIC_ADDR, 0x0d),
  num6:       nec(PANASONIC_ADDR, 0x0e),
  num7:       nec(PANASONIC_ADDR, 0x0f),
  num8:       nec(PANASONIC_ADDR, 0x10),
  num9:       nec(PANASONIC_ADDR, 0x11),
};

// ─── Philips TV ──────────────────────────────────────────────────────────────
// Protocole NEC, adresse 0x04
const PHILIPS_ADDR = 0x04;
const philipsTV: TVCodes = {
  power:      nec(PHILIPS_ADDR, 0x0c),
  volumeUp:   nec(PHILIPS_ADDR, 0x10),
  volumeDown: nec(PHILIPS_ADDR, 0x11),
  mute:       nec(PHILIPS_ADDR, 0x0f),
  channelUp:  nec(PHILIPS_ADDR, 0x20),
  channelDown:nec(PHILIPS_ADDR, 0x21),
  input:      nec(PHILIPS_ADDR, 0x38),
  menu:       nec(PHILIPS_ADDR, 0x43),
  ok:         nec(PHILIPS_ADDR, 0x3d),
  back:       nec(PHILIPS_ADDR, 0x0a),
  up:         nec(PHILIPS_ADDR, 0x41),
  down:       nec(PHILIPS_ADDR, 0x42),
  left:       nec(PHILIPS_ADDR, 0x44),
  right:      nec(PHILIPS_ADDR, 0x40),
  home:       nec(PHILIPS_ADDR, 0x3e),
  num0:       nec(PHILIPS_ADDR, 0x50),
  num1:       nec(PHILIPS_ADDR, 0x51),
  num2:       nec(PHILIPS_ADDR, 0x52),
  num3:       nec(PHILIPS_ADDR, 0x53),
  num4:       nec(PHILIPS_ADDR, 0x54),
  num5:       nec(PHILIPS_ADDR, 0x55),
  num6:       nec(PHILIPS_ADDR, 0x56),
  num7:       nec(PHILIPS_ADDR, 0x57),
  num8:       nec(PHILIPS_ADDR, 0x58),
  num9:       nec(PHILIPS_ADDR, 0x59),
};

// ─── Haier TV ────────────────────────────────────────────────────────────────
// Protocole NEC, adresse 0x1A
const HAIER_ADDR = 0x1a;
const haierTV: TVCodes = {
  power:      nec(HAIER_ADDR, 0x08),
  volumeUp:   nec(HAIER_ADDR, 0x02),
  volumeDown: nec(HAIER_ADDR, 0x03),
  mute:       nec(HAIER_ADDR, 0x10),
  channelUp:  nec(HAIER_ADDR, 0x00),
  channelDown:nec(HAIER_ADDR, 0x01),
  input:      nec(HAIER_ADDR, 0x0d),
  menu:       nec(HAIER_ADDR, 0x19),
  ok:         nec(HAIER_ADDR, 0x18),
  back:       nec(HAIER_ADDR, 0x0e),
  up:         nec(HAIER_ADDR, 0x14),
  down:       nec(HAIER_ADDR, 0x15),
  left:       nec(HAIER_ADDR, 0x16),
  right:      nec(HAIER_ADDR, 0x17),
  home:       nec(HAIER_ADDR, 0x1b),
  num0:       nec(HAIER_ADDR, 0x20),
  num1:       nec(HAIER_ADDR, 0x21),
  num2:       nec(HAIER_ADDR, 0x22),
  num3:       nec(HAIER_ADDR, 0x23),
  num4:       nec(HAIER_ADDR, 0x24),
  num5:       nec(HAIER_ADDR, 0x25),
  num6:       nec(HAIER_ADDR, 0x26),
  num7:       nec(HAIER_ADDR, 0x27),
  num8:       nec(HAIER_ADDR, 0x28),
  num9:       nec(HAIER_ADDR, 0x29),
};

// ─── Canal+ Decodeur ─────────────────────────────────────────────────────────
// Protocole NEC, adresse 0x45
const CANALPLUS_ADDR = 0x45;
const canalplusDecoder: DecoderCodes = {
  power:       nec(CANALPLUS_ADDR, 0x0c),
  ok:          nec(CANALPLUS_ADDR, 0x0d),
  back:        nec(CANALPLUS_ADDR, 0x0e),
  home:        nec(CANALPLUS_ADDR, 0x4d),
  menu:        nec(CANALPLUS_ADDR, 0x09),
  guide:       nec(CANALPLUS_ADDR, 0x4f),
  record:      nec(CANALPLUS_ADDR, 0x37),
  rewind:      nec(CANALPLUS_ADDR, 0x21),
  playPause:   nec(CANALPLUS_ADDR, 0x35),
  fastForward: nec(CANALPLUS_ADDR, 0x20),
  stop:        nec(CANALPLUS_ADDR, 0x31),
  up:          nec(CANALPLUS_ADDR, 0x50),
  down:        nec(CANALPLUS_ADDR, 0x54),
  left:        nec(CANALPLUS_ADDR, 0x51),
  right:       nec(CANALPLUS_ADDR, 0x53),
  num0:        nec(CANALPLUS_ADDR, 0x10),
  num1:        nec(CANALPLUS_ADDR, 0x11),
  num2:        nec(CANALPLUS_ADDR, 0x12),
  num3:        nec(CANALPLUS_ADDR, 0x13),
  num4:        nec(CANALPLUS_ADDR, 0x14),
  num5:        nec(CANALPLUS_ADDR, 0x15),
  num6:        nec(CANALPLUS_ADDR, 0x16),
  num7:        nec(CANALPLUS_ADDR, 0x17),
  num8:        nec(CANALPLUS_ADDR, 0x18),
  num9:        nec(CANALPLUS_ADDR, 0x19),
};

// ─── Export de la base de données complète ───────────────────────────────────
export const irCodesTV: Record<string, TVCodes> = {
  samsung:   samsungTV,
  lg:        lgTV,
  sony:      sonyTV,
  toshiba:   toshibaTV,
  hisense:   hisenseTV,
  tcl:       tclTV,
  skyworth:  skyworthTV,
  panasonic: panasonicTV,
  philips:   philipsTV,
  haier:     haierTV,
};

export const irCodesDecoder: Record<string, DecoderCodes> = {
  canalplus: canalplusDecoder,
};
