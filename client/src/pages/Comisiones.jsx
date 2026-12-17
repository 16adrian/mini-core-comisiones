import { Fragment, useEffect, useState } from 'react';
import { api } from '../api.js';
import { aTexto, dinero, fecha } from '../formato.js';
import Aviso from '../components/Aviso.jsx';
import Campo from '../components/Campo.jsx';

// Rango inicial: el mes actual hasta hoy.
function mesActual() {
  const hoy = new Date();
  return { desde: aTexto(new Date(hoy.getFullYear(), hoy.getMonth(), 1)), hasta: aTexto(hoy) };
}

export default function Comisiones() {
  const [rango, setRango] = useState(mesActual);
  const [resultado, setResultado] = useState(null);
  const [abierto, setAbierto] = useState(null); // vendedor con el detalle visible
  const [aviso, setAviso] = useState(null);

  async function calcular(evento) {
    evento?.preventDefault();
    try {
      setResultado(await api(`/comisiones?${new URLSearchParams(rango)}`));
      setAviso(null);
    } catch (error) {
      setResultado(null);
      setAviso({ tipo: 'error', texto: error.message });
    }
    setAbierto(null);
  }

  useEffect(() => { calcular(); }, []); // primer cálculo al abrir la página

  const cambiar = (e) => setRango({ ...rango, [e.target.name]: e.target.value });

  return (
    <>
      <h1>Comisión por vendedor</h1>

      <form className="formulario" onSubmit={calcular}>
        <Campo etiqueta="Desde" type="date" name="desde" value={rango.desde} onChange={cambiar} required />
        <Campo etiqueta="Hasta" type="date" name="hasta" value={rango.hasta} onChange={cambiar} required />
        <button className="boton">Calcular</button>
      </form>

      <Aviso aviso={aviso} />

      {resultado && (
        <>
          <p>Ventas del {fecha(resultado.desde)} al {fecha(resultado.hasta)}</p>
          {resultado.vendedores.length === 0
            ? <p className="vacio">No hay ventas en ese rango de fechas.</p>
            : <Tabla resultado={resultado} abierto={abierto} setAbierto={setAbierto} />}
        </>
      )}
    </>
  );
}

function Tabla({ resultado, abierto, setAbierto }) {
  const { vendedores, totales } = resultado;
  return (
    <div className="tabla-marco">
      <table className="tabla">
        <thead>
          <tr>
            <th>Vendedor</th>
            <th className="tabla__numero">Ventas</th>
            <th className="tabla__numero">Total vendido</th>
            <th className="tabla__numero">Comisión</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {vendedores.map((v) => {
            const visible = abierto === v.vendedor_id;
            return (
              <Fragment key={v.vendedor_id}>
                <tr>
                  <td>{v.vendedor}</td>
                  <td className="tabla__numero">{v.cantidad}</td>
                  <td className="tabla__numero">{dinero(v.total_ventas)}</td>
                  <td className="tabla__numero"><strong>{dinero(v.total_comision)}</strong></td>
                  <td className="tabla__accion">
                    <button className="enlace" aria-expanded={visible}
                      onClick={() => setAbierto(visible ? null : v.vendedor_id)}>
                      {visible ? 'Ocultar' : 'Ver detalle'}
                    </button>
                  </td>
                </tr>
                {visible && v.ventas.map((venta) => (
                  <tr key={venta.id} className="tabla__detalle">
                    <td>{fecha(venta.fecha)}</td>
                    <td className="tabla__numero">{venta.regla}</td>
                    <td className="tabla__numero">{dinero(venta.monto)} × {venta.porcentaje} %</td>
                    <td className="tabla__numero">{dinero(venta.comision)}</td>
                    <td></td>
                  </tr>
                ))}
              </Fragment>
            );
          })}
        </tbody>
        <tfoot>
          <tr>
            <td>Total</td>
            <td className="tabla__numero">{totales.cantidad}</td>
            <td className="tabla__numero">{dinero(totales.total_ventas)}</td>
            <td className="tabla__numero">{dinero(totales.total_comision)}</td>
            <td></td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
