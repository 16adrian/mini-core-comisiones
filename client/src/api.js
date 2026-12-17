// Único punto de contacto entre la vista y el servidor.
export async function api(ruta, metodo = 'GET', datos) {
  const respuesta = await fetch(`/api${ruta}`, {
    method: metodo,
    headers: datos ? { 'Content-Type': 'application/json' } : undefined,
    body: datos ? JSON.stringify(datos) : undefined,
  });
  const cuerpo = respuesta.status === 204 ? null : await respuesta.json().catch(() => null);
  if (!respuesta.ok) throw new Error(cuerpo?.error ?? 'No se pudo conectar con el servidor.');
  return cuerpo;
}
