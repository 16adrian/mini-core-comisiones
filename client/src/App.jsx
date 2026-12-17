import { NavLink, Route, Routes } from 'react-router';
import Comisiones from './pages/Comisiones.jsx';
import Ventas from './pages/Ventas.jsx';
import Vendedores from './pages/Vendedores.jsx';
import Reglas from './pages/Reglas.jsx';

const PAGINAS = [
  { ruta: '/', nombre: 'Comisiones', Pagina: Comisiones },
  { ruta: '/ventas', nombre: 'Ventas', Pagina: Ventas },
  { ruta: '/vendedores', nombre: 'Vendedores', Pagina: Vendedores },
  { ruta: '/reglas', nombre: 'Reglas', Pagina: Reglas },
];

export default function App() {
  return (
    <>
      <header className="cabecera">
        <strong className="cabecera__marca">Comisiones de ventas</strong>
        <nav className="cabecera__menu">
          {PAGINAS.map(({ ruta, nombre }) => (
            <NavLink key={ruta} to={ruta} end className="cabecera__enlace">{nombre}</NavLink>
          ))}
        </nav>
      </header>
      <main className="contenido">
        <Routes>
          {PAGINAS.map(({ ruta, Pagina }) => <Route key={ruta} path={ruta} element={<Pagina />} />)}
          <Route path="*" element={<h1>Página no encontrada</h1>} />
        </Routes>
      </main>
    </>
  );
}
