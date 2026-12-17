import * as Venta from '../models/ventaModel.js';
import { validarId, validarVenta } from '../services/validaciones.js';

export async function listar(req, res) {
  res.json(await Venta.listar());
}

export async function crear(req, res) {
  res.status(201).json(await Venta.crear(validarVenta(req.body ?? {})));
}

export async function eliminar(req, res) {
  const borrada = await Venta.eliminar(validarId(req.params.id));
  if (!borrada) return res.status(404).json({ error: 'La venta no existe.' });
  res.status(204).end();
}
