-- Datos ficticios de ejemplo.

INSERT INTO vendedores (nombre, correo) VALUES
  ('Ana Torres',     'ana.torres@ejemplo.com'),
  ('Luis Cevallos',  'luis.cevallos@ejemplo.com'),
  ('María Andrade',  'maria.andrade@ejemplo.com'),
  ('Pedro Salazar',  'pedro.salazar@ejemplo.com');

INSERT INTO reglas (nombre, monto_minimo, porcentaje) VALUES
  ('Básica',     0,  5),
  ('Media',    500,  8),
  ('Alta',    1000, 10),
  ('Premium', 2000, 15);

-- Cada venta recibe la regla de mayor monto_minimo que alcanza su monto.
INSERT INTO ventas (vendedor_id, fecha, monto, regla_id)
SELECT v.id, d.fecha::date, d.monto,
       (SELECT r.id FROM reglas r
         WHERE r.monto_minimo <= d.monto
         ORDER BY r.monto_minimo DESC LIMIT 1)
FROM (VALUES
  ('ana.torres@ejemplo.com',    '2026-10-05',  450.00),
  ('luis.cevallos@ejemplo.com', '2026-10-12', 1200.00),
  ('maria.andrade@ejemplo.com', '2026-10-20',  700.00),
  ('pedro.salazar@ejemplo.com', '2026-10-31', 2100.00),
  ('ana.torres@ejemplo.com',    '2026-11-01',  400.00),
  ('ana.torres@ejemplo.com',    '2026-11-10',  800.00),
  ('luis.cevallos@ejemplo.com', '2026-11-12',  499.99),
  ('luis.cevallos@ejemplo.com', '2026-11-18',  500.00),
  ('maria.andrade@ejemplo.com', '2026-11-20', 2500.00),
  ('ana.torres@ejemplo.com',    '2026-11-30', 1500.00),
  ('pedro.salazar@ejemplo.com', '2026-12-01',  950.00),
  ('maria.andrade@ejemplo.com', '2026-12-04', 1000.00),
  ('luis.cevallos@ejemplo.com', '2026-12-09', 3200.00),
  ('ana.torres@ejemplo.com',    '2026-12-15',  250.50)
) AS d (correo, fecha, monto)
JOIN vendedores v ON v.correo = d.correo;
