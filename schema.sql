CREATE DATABASE IF NOT EXISTS serenity_sanctuary;
USE serenity_sanctuary;

-- 1. Tratamientos de Spa
CREATE TABLE spa_treatments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  categoria VARCHAR(60) NOT NULL,
  nombre VARCHAR(120) NOT NULL,
  duracion_min INT NOT NULL,
  precio DECIMAL(10,2) NOT NULL,
  imagen_url VARCHAR(255)
);

-- 2. Cupos y Estadías de Guardería
CREATE TABLE daycare_stays (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nino_nombre VARCHAR(100) NOT NULL,
  edad_anos INT NOT NULL,
  franja_etaria VARCHAR(40) NOT NULL,
  hora_ingreso TIME NOT NULL,
  hora_egreso_estimada TIME NOT NULL,
  estado VARCHAR(30) DEFAULT 'En sala'
);

-- 3. Ficha Infantil y Cuidados
CREATE TABLE child_care_profiles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nino_nombre VARCHAR(100) NOT NULL,
  alergias TEXT,
  restricciones_alimentarias TEXT,
  protocolo_calma TEXT,
  contacto_emergencia VARCHAR(120) NOT NULL
);

-- 4. Bitácora Diaria y Guía de Cuidados
CREATE TABLE daily_care_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nino_nombre VARCHAR(100) NOT NULL,
  etapa VARCHAR(60) NOT NULL,
  observacion TEXT NOT NULL,
  registrado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 5. Reservas Sincronizadas (Spa + Guardería)
CREATE TABLE synced_bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  adulto_nombre VARCHAR(100) NOT NULL,
  nino_nombre VARCHAR(100) NOT NULL,
  treatment_id INT NOT NULL,
  fecha_turno DATETIME NOT NULL,
  estado_sincronizacion VARCHAR(30) DEFAULT 'Sincronizada',
  FOREIGN KEY (treatment_id) REFERENCES spa_treatments(id)
);

-- 6. Packs y Facturación
CREATE TABLE packages_billing (
  id INT AUTO_INCREMENT PRIMARY KEY,
  cliente_nombre VARCHAR(100) NOT NULL,
  unidad_negocio ENUM('Spa', 'Guarderia', 'Combo') NOT NULL,
  monto DECIMAL(10,2) NOT NULL,
  estado_pago VARCHAR(25) DEFAULT 'Pagado',
  creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 7. Finanzas Conjuntas y Gastos Compartidos
CREATE TABLE shared_finance (
  id INT AUTO_INCREMENT PRIMARY KEY,
  concepto VARCHAR(140) NOT NULL,
  tipo ENUM('Ingreso', 'Gasto Compartido') NOT NULL,
  porcentaje_spa DECIMAL(5,2) DEFAULT 50.00,
  porcentaje_guarderia DECIMAL(5,2) DEFAULT 50.00,
  monto_total DECIMAL(10,2) NOT NULL,
  fecha_registro DATE NOT NULL
);

INSERT INTO spa_treatments (categoria, nombre, duracion_min, precio, imagen_url) VALUES
('HIDROTERAPIA', 'Circuito Termal Verde', 90, 18500.00, 'img/spa-hidro.jpg'),
('MASAJES', 'Masaje Botánico Relax', 60, 15000.00, 'img/spa-masajes.jpg'),
('TERAPIAS FACIALES', 'Ritual Herbal Luminoso', 75, 16800.00, 'img/spa-facial.jpg'),
('EXPERIENCIA COMPLETA', 'Día Serenity Integral', 150, 29000.00, 'img/spa-integral.jpg');