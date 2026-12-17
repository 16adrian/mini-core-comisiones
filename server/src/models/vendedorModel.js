import { pool } from '../config/db.js';

export async function listar() {
  const { rows } = await pool.query('SELECT id, nombre, correo FROM vendedores ORDER BY nombre');
  return rows;
}

export async function crear({ nombre, correo }) {
  const { rows } = await pool.query(
    'INSERT INTO vendedores (nombre, correo) VALUES ($1, $2) RETURNING id, nombre, correo',
    [nombre, correo],
  );
  return rows[0];
}

export async function eliminar(id) {
  const { rowCount } = await pool.query('DELETE FROM vendedores WHERE id = $1', [id]);
  return rowCount > 0;
}
