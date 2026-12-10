const tokens = require('../docs/disseny/tokens.json');

// Lluminància relativa d'un color (fórmula de les WCAG)
function lluminancia(hex) {
  const [r, g, b] = hex.replace('#', '').match(/.{2}/g)
    .map((c) => parseInt(c, 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

// Ràtio de contrast entre dos colors (d'1:1 a 21:1)
function contrast(hex1, hex2) {
  const [clar, fosc] = [lluminancia(hex1), lluminancia(hex2)].sort((a, b) => b - a);
  return (clar + 0.05) / (fosc + 0.05);
}

// [color del text o element, color del fons, mínim exigit]
const parelles = [
  ['onPrimary', 'primary', 4.5],     // text sobre botó principal (1.4.3)
  ['onSecondary', 'secondary', 4.5], // text sobre botó secundari (1.4.3)
  ['onSurface', 'surface', 4.5],     // text normal sobre el fons (1.4.3)
  ['onError', 'error', 4.5],         // text dels missatges d'error (1.4.3)
  ['primary', 'surface', 3],         // vora o icona sobre el fons (1.4.11)
  ['outline', 'surface', 3],         // vores dels camps de formulari (1.4.11)
];

describe('Contrast de la paleta de GymFlow (WCAG 2.2 AA)', () => {
  test.each(parelles)('%s sobre %s >= %d:1', (davant, fons, minim) => {
    const ratio = contrast(tokens.color[davant], tokens.color[fons]);
    expect(ratio).toBeGreaterThanOrEqual(minim);
  });
});