const moneda = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

export const dinero = (valor) => moneda.format(valor);

// '2026-11-30' -> '30/11/2026'
export const fecha = (texto) => texto.split('-').reverse().join('/');

// Fecha local del navegador en formato AAAA-MM-DD.
export const aTexto = (d) =>
  [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
