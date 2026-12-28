/** ≤ 900px: composição de celular e tablet em pé. Repetido em tokens.css, styles.css e no preload do hero em index.html. */
export const COMPACT = '(max-width: 900px)';
/** ≤ 600px: celular, que recebe as versões menores das ilustrações (<nome>-sm.webp). */
export const PHONE = '(max-width: 600px)';
/** "Como funciona" sem prender a tela: quem pediu menos movimento e telas baixas (celular deitado, zoom alto). */
export const STATIC_STORY = '(prefers-reduced-motion: reduce), (max-height: 480px)';
