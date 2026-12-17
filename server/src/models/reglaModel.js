import { pool } from '../config/db.js';

export async function listar() {
  const { rows } = await pool.query(
    'SELECT id, nombre, monto_minimo, porcentaje FROM reglas ORDER BY monto_minimo',
  );
  return rows;
}

export async function crear({ nombre, monto_minimo, porcentaje }) {
  const { rows } = await pool.query(
    `INSERT INTO reglas (nombre, monto_minimo, porcentaje)
     VALUES ($1, $2, $3) RETURNING id, nombre, monto_minimo, porcentaje`,
    [nombre, monto_minimo, porcentaje],
  );
  await reasignarVentas();
  return rows[0];
}

export async function cambiarPorcentaje(id, porcentaje) {
  const { rows } = await pool.query(
    `UPDATE reglas SET porcentaje = $2 WHERE id = $1
     RETURNING id, nombre, monto_minimo, porcentaje`,
    [id, porcentaje],
  );
  return rows[0];
}

// Al crear una regla, las ventas ya registradas pasan a la regla que ahora les toca.
async function reasignarVentas() {
  await pool.query(`
    UPDATE ventas SET regla_id = (
      SELECT r.id FROM reglas r
       WHERE r.monto_minimo <= ventas.monto
       ORDER BY r.monto_minimo DESC LIMIT 1)`);
}
