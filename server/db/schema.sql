-- Mini-core de comisiones: 3 tablas relacionadas.
-- vendedores 1 --- N ventas N --- 1 reglas

DROP TABLE IF EXISTS ventas;
DROP TABLE IF EXISTS vendedores;
DROP TABLE IF EXISTS reglas;

CREATE TABLE vendedores (
  id     SERIAL PRIMARY KEY,
  nombre VARCHAR(80)  NOT NULL,
  correo VARCHAR(120) NOT NULL UNIQUE
);

-- Una regla se aplica a las ventas cuyo monto es mayor o igual a monto_minimo.
CREATE TABLE reglas (
  id           SERIAL PRIMARY KEY,
  nombre       VARCHAR(60)   NOT NULL,
  monto_minimo NUMERIC(10,2) NOT NULL UNIQUE CHECK (monto_minimo >= 0),
  porcentaje   NUMERIC(5,2)  NOT NULL CHECK (porcentaje > 0 AND porcentaje <= 100)
);

CREATE TABLE ventas (
  id          SERIAL PRIMARY KEY,
  vendedor_id INTEGER       NOT NULL REFERENCES vendedores(id),
  regla_id    INTEGER       NOT NULL REFERENCES reglas(id),
  fecha       DATE          NOT NULL,
  monto       NUMERIC(10,2) NOT NULL CHECK (monto > 0)
);

-- El filtro principal es por fecha: el índice evita recorrer toda la tabla.
CREATE INDEX idx_ventas_fecha ON ventas (fecha);
