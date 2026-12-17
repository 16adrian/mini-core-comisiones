import { pool } from '../config/db.js';

// Une las 3 tablas. La usan el listado de ventas y el cálculo de comisiones.
const SELECT_VENTAS = `
  SELECT ve.id, ve.fecha, ve.monto,
         ve.vendedor_id, vd.nombre AS vendedor,
         re.nombre AS regla, re.porcentaje
    FROM ventas ve
    JOIN vendedores vd ON vd.id = ve.vendedor_id
    JOIN reglas     re ON re.id = ve.regla_id`;

export async function listar() {
  const { rows } = await pool.query(`${SELECT_VENTAS} ORDER BY ve.fecha DESC, ve.id DESC`);
  return rows;
}

// FILTRO del mini-core: solo las ventas entre las dos fechas, incluidas ambas.
export async function listarPorFechas(desde, hasta) {
  const { rows } = await pool.query(
    `${SELECT_VENTAS}
      WHERE ve.fecha BETWEEN $1 AND $2
      ORDER BY vd.nombre, ve.fecha, ve.id`,
    [desde, hasta],
  );
  return rows;
}

// El servidor elige la regla: la de mayor monto_minimo que la venta alcanza.
export async function crear({ vendedor_id, fecha, monto }) {
  const { rows } = await pool.query(
    `INSERT INTO ventas (vendedor_id, fecha, monto, regla_id)
     VALUES ($1, $2, $3::numeric,
       (SELECT id FROM reglas
         WHERE monto_minimo <= $3::numeric
         ORDER BY monto_minimo DESC LIMIT 1))
     RETURNING id`,
    [vendedor_id, fecha, monto],
  );
  return rows[0];
}

export async function eliminar(id) {
  const { rowCount } = await pool.query('DELETE FROM ventas WHERE id = $1', [id]);
  return rowCount > 0;
}
