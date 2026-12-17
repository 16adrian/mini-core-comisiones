// Validaciones del servidor. El navegador también valida, pero eso se puede saltar.

export class ErrorValidacion extends Error {}

const exigir = (condicion, mensaje) => {
  if (!condicion) throw new ErrorValidacion(mensaje);
};

// Fecha de hoy en Ecuador, aunque el servidor de Render use la hora UTC.
export const hoy = () =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Guayaquil' }).format(new Date());

// Acepta solo AAAA-MM-DD y fechas que existen (rechaza 2026-02-30).
export function esFecha(texto) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(texto ?? '')) return false;
  const fecha = new Date(`${texto}T00:00:00Z`);
  return !Number.isNaN(fecha.getTime()) && fecha.toISOString().startsWith(texto);
}

function numero(valor, mensaje, { min, max }) {
  const n = Number(valor);
  const vacio = valor === '' || valor === null || valor === undefined;
  exigir(!vacio && Number.isFinite(n) && n >= min && n <= max, mensaje);
  return Math.round(n * 100) / 100;
}

function texto(valor, campo, largo) {
  const limpio = String(valor ?? '').trim();
  exigir(limpio.length >= 3 && limpio.length <= largo, `${campo}: escribe entre 3 y ${largo} caracteres.`);
  return limpio;
}

export function validarId(valor) {
  const id = Number(valor);
  exigir(Number.isInteger(id) && id > 0 && id <= 2147483647, 'El identificador no es válido.');
  return id;
}

export function validarRango({ desde, hasta }) {
  exigir(esFecha(desde), 'La fecha "desde" no es válida.');
  exigir(esFecha(hasta), 'La fecha "hasta" no es válida.');
  exigir(desde <= hasta, 'La fecha "desde" no puede ser posterior a la fecha "hasta".');
  return { desde, hasta };
}

export function validarVendedor({ nombre, correo }) {
  const limpio = String(correo ?? '').trim().toLowerCase();
  exigir(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(limpio) && limpio.length <= 120, 'El correo no es válido.');
  return { nombre: texto(nombre, 'Nombre', 80), correo: limpio };
}

export function validarVenta({ vendedor_id, fecha, monto }) {
  exigir(esFecha(fecha), 'La fecha de la venta no es válida.');
  exigir(fecha <= hoy(), 'La fecha de la venta no puede ser futura.');
  return {
    vendedor_id: validarId(vendedor_id),
    fecha,
    monto: numero(monto, 'El monto debe estar entre 0.01 y 99999999.', { min: 0.01, max: 99999999 }),
  };
}

export function validarPorcentaje(valor) {
  return numero(valor, 'El porcentaje debe estar entre 0.01 y 100.', { min: 0.01, max: 100 });
}

export function validarRegla({ nombre, monto_minimo, porcentaje }) {
  return {
    nombre: texto(nombre, 'Nombre', 60),
    monto_minimo: numero(monto_minimo, 'El monto mínimo debe ser 0 o mayor.', { min: 0, max: 99999999 }),
    porcentaje: validarPorcentaje(porcentaje),
  };
}
