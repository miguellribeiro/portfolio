/**
 * Geometria da logo: o m é o rosto do sagui e a palavra continua o m. Uma cor só (currentColor).
 * Viewbox do símbolo: 0 0 112 58. Da palavra: 0 0 363.45 78.
 * Abaixo de ~40px de largura use a versão sem olhos e de hastes grossas, em public/favicon.svg.
 */
export const LOGO_M = 'M14.5 58V20.5A20.75 20.5 0 0 1 56 20.5A20.75 20.5 0 0 1 97.5 20.5V58H84.5V22.96A11 11 0 0 0 62.5 22.96V58H49.5V22.96A11 11 0 0 0 27.5 22.96V58ZM15.5 47.5H14.5A14.5 14.5 0 0 1 14.5 18.5H15.5ZM96.5 18.5H97.5A14.5 14.5 0 0 1 97.5 47.5H96.5Z';
export const LOGO_EYES = 'M33.75 29.25h9.5v9.5h-9.5ZM68.75 29.25h9.5v9.5h-9.5Z';
export const LOGO_ANPE = 'M117.5 29a29 29 0 1 1 58 0a29 29 0 1 1 -58 0ZM130.5 29a16 16 0 1 0 32 0a16 16 0 1 0 -32 0ZM162.5 0H175.5V58H162.5ZM184 58V24.5a24.5 24.5 0 0 1 49 0V58h-13V24.5a11.5 11.5 0 0 0 -23 0V58ZM241.5 29a29 29 0 1 1 58 0a29 29 0 1 1 -58 0ZM254.5 29a16 16 0 1 0 32 0a16 16 0 1 0 -32 0ZM241.5 0H254.5V78H241.5ZM362.83 34.98A29 29 0 1 0 356 48.4L346.34 39.71A16 16 0 0 1 319.61 34.98ZM319.61 23.02A16 16 0 0 1 349.29 23.02Z';

/** Os dois vãos do m, na ordem de leitura: recorte e posição x (viewbox do símbolo). */
export const LOGO_DOORS = [
  { d: 'M27.5 58V22.96a11 11 0 0 1 22 0V58Z', center: 38.5 },
  { d: 'M62.5 58V22.96a11 11 0 0 1 22 0V58Z', center: 73.5 },
];
