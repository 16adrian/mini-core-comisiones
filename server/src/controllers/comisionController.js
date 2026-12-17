// Controlador principal del mini-core: valida -> filtra (modelo) -> calcula (servicio) -> responde.
import * as Venta from '../models/ventaModel.js';
import { resumirPorVendedor } from '../services/comisiones.js';
import { validarRango } from '../services/validaciones.js';

export async function calcular(req, res) {
  const { desde, hasta } = validarRango(req.query);
  const ventas = await Venta.listarPorFechas(desde, hasta);
  res.json({ desde, hasta, ...resumirPorVendedor(ventas) });
}
