// CÁLCULO del mini-core. Son funciones puras: no conocen Express ni la base de datos.

// Se calcula en centavos enteros para no arrastrar errores de decimales.
export function calcularComision(monto, porcentaje) {
  const centavos = Math.round(monto * 100);
  const puntos = Math.round(porcentaje * 100); // 8 % -> 800
  return Math.round((centavos * puntos) / 10000) / 100;
}

const sumar = (lista, campo) =>
  lista.reduce((total, item) => total + Math.round(item[campo] * 100), 0) / 100;

// Recibe las ventas ya filtradas y devuelve un resumen por vendedor más los totales.
export function resumirPorVendedor(ventas) {
  const grupos = new Map();

  for (const venta of ventas) {
    const detalle = { ...venta, comision: calcularComision(venta.monto, venta.porcentaje) };
    if (!grupos.has(venta.vendedor_id)) grupos.set(venta.vendedor_id, []);
    grupos.get(venta.vendedor_id).push(detalle);
  }

  const vendedores = [...grupos.values()]
    .map((detalle) => ({
      vendedor_id: detalle[0].vendedor_id,
      vendedor: detalle[0].vendedor,
      cantidad: detalle.length,
      total_ventas: sumar(detalle, 'monto'),
      total_comision: sumar(detalle, 'comision'),
      ventas: detalle,
    }))
    .sort((a, b) => b.total_comision - a.total_comision);

  return {
    vendedores,
    totales: {
      cantidad: ventas.length,
      total_ventas: sumar(vendedores, 'total_ventas'),
      total_comision: sumar(vendedores, 'total_comision'),
    },
  };
}
