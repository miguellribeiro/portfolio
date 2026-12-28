const FILES = import.meta.glob('./icons/*.webp', { eager: true, import: 'default', query: '?url' });

/** Ícones 3D dos itens dos planos (192 px), pelo nome do arquivo em icons/. */
export const iconUrl = (name) => FILES[`./icons/${name}.webp`];
