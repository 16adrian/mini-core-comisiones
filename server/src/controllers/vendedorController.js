import * as Vendedor from '../models/vendedorModel.js';
import { validarId, validarVendedor } from '../services/validaciones.js';

export async function listar(req, res) {
  res.json(await Vendedor.listar());
}

export async function crear(req, res) {
  res.status(201).json(await Vendedor.crear(validarVendedor(req.body ?? {})));
}

export async function eliminar(req, res) {
  const borrado = await Vendedor.eliminar(validarId(req.params.id));
  if (!borrado) return res.status(404).json({ error: 'El vendedor no existe.' });
  res.status(204).end();
}
