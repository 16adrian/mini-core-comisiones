// Tabla de rutas: qué dirección atiende cada controlador.
import { Router } from 'express';
import * as comision from '../controllers/comisionController.js';
import * as vendedor from '../controllers/vendedorController.js';
import * as venta from '../controllers/ventaController.js';
import * as regla from '../controllers/reglaController.js';

const router = Router();

router.get('/comisiones', comision.calcular);

router.get('/vendedores', vendedor.listar);
router.post('/vendedores', vendedor.crear);
router.delete('/vendedores/:id', vendedor.eliminar);

router.get('/ventas', venta.listar);
router.post('/ventas', venta.crear);
router.delete('/ventas/:id', venta.eliminar);

router.get('/reglas', regla.listar);
router.post('/reglas', regla.crear);
router.patch('/reglas/:id', regla.cambiarPorcentaje);

export default router;
