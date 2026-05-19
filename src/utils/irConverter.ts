// Utilitaires pour encoder et valider les signaux IR

// Encode un signal NEC standard (38kHz)
// Protocole: leader 9000/4500µs, bit-0: 562/562µs, bit-1: 562/1688µs
export function encodeNEC(address: number, command: number): number[] {
  const result: number[] = [9000, 4500];
  const data = [address, address ^ 0xff, command, command ^ 0xff];
  for (const byte of data) {
    for (let bit = 0; bit < 8; bit++) {
      result.push(562);
      result.push((byte >> bit) & 1 ? 1688 : 562);
    }
  }
  result.push(562);
  return result;
}

// Encode un signal Samsung (similaire NEC mais leader 4500/4500µs et adresse répétée)
export function encodeSamsung(address: number, command: number): number[] {
  const result: number[] = [4500, 4500];
  const data = [address, address, command, command ^ 0xff];
  for (const byte of data) {
    for (let bit = 0; bit < 8; bit++) {
      result.push(560);
      result.push((byte >> bit) & 1 ? 1600 : 560);
    }
  }
  result.push(560);
  return result;
}

// Encode un signal Sony SIRC 12-bit (7-bit commande + 5-bit périphérique, 40kHz)
export function encodeSIRC12(command: number, device: number): number[] {
  const result: number[] = [2400, 600];
  for (let bit = 0; bit < 7; bit++) {
    result.push((command >> bit) & 1 ? 1200 : 600);
    result.push(600);
  }
  for (let bit = 0; bit < 5; bit++) {
    result.push((device >> bit) & 1 ? 1200 : 600);
    result.push(600);
  }
  return result;
}

// Valide qu'un motif IR est correct (non vide, longueur paire, valeurs positives)
export function validatePattern(pattern: number[]): boolean {
  if (!pattern || pattern.length === 0) return false;
  if (pattern.length % 2 !== 0) return false;
  return pattern.every(v => v > 0 && v < 100000);
}

// Valide qu'une fréquence IR est dans une plage acceptable
export function validateFrequency(frequency: number): boolean {
  return frequency >= 20000 && frequency <= 60000;
}

// Formate un motif en chaîne lisible pour le débogage
export function patternToString(pattern: number[]): string {
  return pattern.join(',');
}
