import { useState } from 'react';
import { useLista } from '../useLista.js';
import Aviso from '../components/Aviso.jsx';
import Campo from '../components/Campo.jsx';

const VACIO = { nombre: '', correo: '' };

export default function Vendedores() {
  const { lista, aviso, ejecutar } = useLista('/vendedores');
  const [datos, setDatos] = useState(VACIO);

  const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value });

  async function guardar(evento) {
    evento.preventDefault();
    if (await ejecutar('POST', '', datos, 'Vendedor registrado.')) setDatos(VACIO);
  }

  return (
    <>
      <h1>Vendedores</h1>

      <form className="formulario" onSubmit={guardar}>
        <Campo etiqueta="Nombre" name="nombre" maxLength="80" value={datos.nombre} onChange={cambiar} required />
        <Campo etiqueta="Correo" type="email" name="correo" value={datos.correo} onChange={cambiar} required />
        <button className="boton">Registrar vendedor</button>
      </form>

      <Aviso aviso={aviso} />

      <div className="tabla-marco">
        <table className="tabla">
          <thead><tr><th>Nombre</th><th>Correo</th><th></th></tr></thead>
          <tbody>
            {lista.map((v) => (
              <tr key={v.id}>
                <td>{v.nombre}</td>
                <td>{v.correo}</td>
                <td className="tabla__accion">
                  <button className="enlace enlace--peligro" onClick={() =>
                    confirm(`¿Eliminar a ${v.nombre}?`)
                    && ejecutar('DELETE', `/${v.id}`, null, 'Vendedor eliminado.')}>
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
