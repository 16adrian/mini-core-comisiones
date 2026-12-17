// Pide la cadena de conexión de Neon y la guarda en el archivo .env de la raíz.
import { existsSync, writeFileSync } from 'node:fs';
import { createInterface } from 'node:readline/promises';

const ARCHIVO = new URL('../../.env', import.meta.url);
const consola = createInterface({ input: process.stdin, output: process.stdout });

async function configurar() {
  if (existsSync(ARCHIVO)) {
    const cambiar = await consola.question('Ya hay una conexión guardada. ¿Cambiarla? (s/n): ');
    if (cambiar.trim().toLowerCase() !== 's') return;
  }

  const respuesta = await consola.question('Pega la cadena de conexión de Neon y pulsa Enter:\n');
  // Neon a veces copia el comando completo: psql 'postgresql://...'
  const url = respuesta.match(/postgres(?:ql)?:\/\/[^\s'"]+@[^\s'"]+/)?.[0];
  if (!url) {
    console.error('Eso no parece una cadena de conexión. Debe empezar con postgresql://');
    process.exitCode = 1;
    return;
  }

  writeFileSync(ARCHIVO, `DATABASE_URL=${url.replace('sslmode=require', 'sslmode=verify-full')}\nPORT=4000\n`);
  console.log('Conexión guardada en el archivo .env');
}

await configurar();
consola.close();
