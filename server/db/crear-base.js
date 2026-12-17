// Crea las 3 tablas y carga los datos de ejemplo. ATENCIÓN: borra lo que haya.
import { readFile } from 'node:fs/promises';
import { pool } from '../src/config/db.js';

const leer = (archivo) => readFile(new URL(archivo, import.meta.url), 'utf8');

try {
  await pool.query(await leer('./schema.sql'));
  await pool.query(await leer('./seed.sql'));
  const { rows } = await pool.query(`
    SELECT (SELECT COUNT(*) FROM vendedores) AS vendedores,
           (SELECT COUNT(*) FROM reglas)     AS reglas,
           (SELECT COUNT(*) FROM ventas)     AS ventas`);
  console.log('Base creada. Registros cargados:', rows[0]);
} catch (error) {
  // Los errores de red llegan dentro de un evento, con el detalle en error.error.
  const causa = error.error ?? error;
  console.error('No se pudo crear la base:', causa.code ?? '', causa.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
