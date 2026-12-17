import { useState } from 'react';
import { aTexto, dinero, fecha } from '../formato.js';
import { useLista } from '../useLista.js';
import Aviso from '../components/Aviso.jsx';
import Campo from '../components/Campo.jsx';

const VACIO = { vendedor_id: '', fecha: aTexto(new Date()), monto: '' };

export default function Ventas() {
  const { lista, aviso, ejecutar } = useLista('/ventas');
  const { lista: vendedores } = useLista('/vendedores');
  const [datos, setDatos] = useState(VACIO);

  const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value });

  async function guardar(evento) {
    evento.preventDefault();
    if (await ejecutar('POST', '', datos, 'Venta registrada. El servidor asignó la regla.')) setDatos(VACIO);
  }

  return (
    <>
      <h1>Ventas</h1>

      <form className="formulario" onSubmit={guardar}>
        <Campo etiqueta="Vendedor" name="vendedor_id" value={datos.vendedor_id} onChange={cambiar} required>
          <option value="">Elige un vendedor</option>
          {vendedores.map((v) => <option key={v.id} value={v.id}>{v.nombre}</option>)}
        </Campo>
        <Campo etiqueta="Fecha" type="date" name="fecha" value={datos.fecha} onChange={cambiar} required />
        <Campo etiqueta="Monto (USD)" type="number" min="0.01" step="0.01" name="monto"
          value={datos.monto} onChange={cambiar} required />
        <button className="boton">Registrar venta</button>
      </form>

      <Aviso aviso={aviso} />

      <div className="tabla-marco">
        <table className="tabla">
          <thead>
            <tr><th>Fecha</th><th>Vendedor</th><th className="tabla__numero">Monto</th><th>Regla</th><th></th></tr>
          </thead>
          <tbody>
            {lista.map((v) => (
              <tr key={v.id}>
                <td>{fecha(v.fecha)}</td>
                <td>{v.vendedor}</td>
                <td className="tabla__numero">{dinero(v.monto)}</td>
                <td>{v.regla} ({v.porcentaje} %)</td>
                <td className="tabla__accion">
                  <button className="enlace enlace--peligro" onClick={() =>
                    confirm(`¿Eliminar la venta de ${dinero(v.monto)} de ${v.vendedor}?`)
                    && ejecutar('DELETE', `/${v.id}`, null, 'Venta eliminada.')}>
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
