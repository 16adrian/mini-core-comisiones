// Pruebas con resultados que se pueden comprobar a mano. No necesitan base de datos.
import test from 'node:test';
import assert from 'node:assert/strict';
import { calcularComision, resumirPorVendedor } from '../src/services/comisiones.js';
import { esFecha, validarRango, validarVenta } from '../src/services/validaciones.js';

const venta = (vendedor_id, monto, porcentaje) => ({
  vendedor_id, vendedor: `V${vendedor_id}`, monto, porcentaje,
});

test('la comisión es monto por porcentaje, redondeada a centavos', () => {
  assert.equal(calcularComision(800, 8), 64);
  assert.equal(calcularComision(499.99, 5), 25);
  assert.equal(calcularComision(250.5, 5), 12.53);
});

test('agrupa por vendedor, suma y ordena por comisión', () => {
  const r = resumirPorVendedor([venta(1, 400, 5), venta(2, 2500, 15), venta(1, 800, 8)]);
  assert.deepEqual(r.vendedores.map((v) => [v.vendedor, v.cantidad, v.total_comision]),
    [['V2', 1, 375], ['V1', 2, 84]]);
  assert.deepEqual(r.totales, { cantidad: 3, total_ventas: 3700, total_comision: 459 });
});

test('un rango sin ventas devuelve totales en cero', () => {
  assert.deepEqual(resumirPorVendedor([]),
    { vendedores: [], totales: { cantidad: 0, total_ventas: 0, total_comision: 0 } });
});

test('rechaza fechas inexistentes y rangos al revés', () => {
  assert.equal(esFecha('2026-02-30'), false);
  assert.throws(() => validarRango({ desde: '2026-12-01', hasta: '2026-11-01' }), /posterior/);
  assert.throws(() => validarRango({ desde: '2026-12-01' }), /hasta/);
});

test('rechaza ventas con monto cero o fecha futura', () => {
  assert.throws(() => validarVenta({ vendedor_id: 1, fecha: '2026-11-01', monto: 0 }), /monto/);
  assert.throws(() => validarVenta({ vendedor_id: 1, fecha: '2999-01-01', monto: 10 }), /futura/);
});
