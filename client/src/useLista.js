// Hook compartido por Ventas, Vendedores y Reglas: carga la lista y ejecuta acciones.
import { useCallback, useEffect, useState } from 'react';
import { api } from './api.js';

export function useLista(ruta) {
  const [lista, setLista] = useState([]);
  const [aviso, setAviso] = useState(null);

  const cargar = useCallback(async () => {
    try {
      setLista(await api(ruta));
    } catch (error) {
      setAviso({ tipo: 'error', texto: error.message });
    }
  }, [ruta]);

  useEffect(() => { cargar(); }, [cargar]);

  // Devuelve true si el servidor aceptó la acción.
  async function ejecutar(metodo, sufijo, datos, mensaje) {
    try {
      await api(ruta + sufijo, metodo, datos);
      setAviso({ tipo: 'ok', texto: mensaje });
      await cargar();
      return true;
    } catch (error) {
      setAviso({ tipo: 'error', texto: error.message });
      return false;
    }
  }

  return { lista, aviso, ejecutar };
}
