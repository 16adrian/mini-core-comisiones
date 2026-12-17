import * as Regla from '../models/reglaModel.js';
import { validarId, validarPorcentaje, validarRegla } from '../services/validaciones.js';

export async function listar(req, res) {
  res.json(await Regla.listar());
}

export async function crear(req, res) {
  res.status(201).json(await Regla.crear(validarRegla(req.body ?? {})));
}

export async function cambiarPorcentaje(req, res) {
  const id = validarId(req.params.id);
  const regla = await Regla.cambiarPorcentaje(id, validarPorcentaje(req.body?.porcentaje));
  if (!regla) return res.status(404).json({ error: 'La regla no existe.' });
  res.json(regla);
}
