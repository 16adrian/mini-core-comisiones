import { useState } from 'react';
import { dinero } from '../formato.js';
import { useLista } from '../useLista.js';
import Aviso from '../components/Aviso.jsx';
import Campo from '../components/Campo.jsx';

const VACIO = { nombre: '', monto_minimo: '', porcentaje: '' };

export default function Reglas() {
  const { lista, aviso, ejecutar } = useLista('/reglas');
  const [datos, setDatos] = useState(VACIO);

  const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value });

  async function guardar(evento) {
    evento.preventDefault();
    if (await ejecutar('POST', '', datos, 'Regla creada. Las ventas se reasignaron.')) setDatos(VACIO);
  }

  function cambiarPorcentaje(regla) {
    const porcentaje = prompt(`Nuevo porcentaje para la regla ${regla.nombre}:`, regla.porcentaje);
    if (porcentaje !== null) {
      ejecutar('PATCH', `/${regla.id}`, { porcentaje }, `Porcentaje de ${regla.nombre} actualizado.`);
    }
  }

  return (
    <>
      <h1>Reglas de comisión</h1>
      <p>Cada venta usa la regla con el monto mínimo más alto que alcanza.</p>

      <form className="formulario" onSubmit={guardar}>
        <Campo etiqueta="Nombre" name="nombre" maxLength="60" value={datos.nombre} onChange={cambiar} required />
        <Campo etiqueta="Monto mínimo (USD)" type="number" min="0" step="0.01" name="monto_minimo"
          value={datos.monto_minimo} onChange={cambiar} required />
        <Campo etiqueta="Porcentaje" type="number" min="0.01" max="100" step="0.01" name="porcentaje"
          value={datos.porcentaje} onChange={cambiar} required />
        <button className="boton">Crear regla</button>
      </form>

      <Aviso aviso={aviso} />

      <div className="tabla-marco">
        <table className="tabla">
          <thead>
            <tr>
              <th>Regla</th><th className="tabla__numero">Ventas desde</th>
              <th className="tabla__numero">Comisión</th><th></th>
            </tr>
          </thead>
          <tbody>
            {lista.map((r) => (
              <tr key={r.id}>
                <td>{r.nombre}</td>
                <td className="tabla__numero">{dinero(r.monto_minimo)}</td>
                <td className="tabla__numero">{r.porcentaje} %</td>
                <td className="tabla__accion">
                  <button className="enlace" onClick={() => cambiarPorcentaje(r)}>Cambiar porcentaje</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
