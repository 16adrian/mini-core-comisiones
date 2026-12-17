// Conexión única a PostgreSQL (Neon), compartida por todos los modelos.
import { setDefaultAutoSelectFamilyAttemptTimeout } from 'node:net';
import { fileURLToPath } from 'node:url';
import { neonConfig, Pool, types } from '@neondatabase/serverless';
import dotenv from 'dotenv';
import ws from 'ws';

// El driver de Neon viaja por el puerto 443, como una página web.
// Así funciona también en redes que bloquean el 5432, el puerto normal de PostgreSQL.
neonConfig.webSocketConstructor = ws;

// Node espera solo 250 ms por cada dirección del servidor. Neon está lejos y necesita más.
setDefaultAutoSelectFamilyAttemptTimeout(5000);

// El archivo .env está en la raíz del proyecto, dos carpetas arriba de src.
dotenv.config({ path: fileURLToPath(new URL('../../../.env', import.meta.url)), quiet: true });

if (!process.env.DATABASE_URL) {
  console.error('Falta DATABASE_URL. Ejecuta npm run configurar y pega tu conexión de Neon.');
  process.exit(1);
}

// PostgreSQL entrega NUMERIC y DATE en formatos que aquí no convienen:
types.setTypeParser(1700, Number);          // NUMERIC -> número, no texto
types.setTypeParser(1082, (fecha) => fecha); // DATE -> 'AAAA-MM-DD', sin zona horaria

export const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// Neon cierra las conexiones inactivas; sin esto, ese cierre detendría el servidor.
pool.on('error', (error) => console.error('Conexión inactiva cerrada:', error.message));
