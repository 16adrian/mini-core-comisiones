import { fileURLToPath } from 'node:url';
import express from 'express';
import rutas from './routes/index.js';
import { ErrorValidacion } from './services/validaciones.js';

const CLIENTE = fileURLToPath(new URL('../../client/dist', import.meta.url));

export const app = express();

app.use(express.json());
app.use('/api', rutas);
app.use('/api', (req, res) => res.status(404).json({ error: 'Esa ruta de la API no existe.' }));

// En producción, Express también entrega la vista compilada de React.
app.use(express.static(CLIENTE));
app.get('/{*ruta}', (req, res) => res.sendFile('index.html', { root: CLIENTE }));

// Errores que detecta PostgreSQL, traducidos para el usuario.
function mensajeBD(codigo, metodo) {
  if (codigo === '23505') return 'Ya existe un registro con ese valor.'; // UNIQUE
  if (codigo !== '23503') return null;                                   // REFERENCES
  return metodo === 'DELETE'
    ? 'No se puede eliminar: el vendedor tiene ventas registradas.'
    : 'El vendedor elegido no existe.';
}

app.use((error, req, res, next) => {
  if (error instanceof ErrorValidacion) return res.status(400).json({ error: error.message });
  const conflicto = mensajeBD(error.code, req.method);
  if (conflicto) return res.status(409).json({ error: conflicto });
  if (error.status === 400) return res.status(400).json({ error: 'Los datos enviados no son válidos.' });
  if (error.status === 404) return res.status(404).send('Falta compilar la vista: npm run build');
  console.error(error);
  res.status(500).json({ error: 'Error interno del servidor.' });
});
