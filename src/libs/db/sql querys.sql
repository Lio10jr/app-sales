CREATE DATABASE sales_db;

USE sales_db;

CREATE TABLE IF NOT EXISTS user (
	id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(250) NOT NULL,
    username VARCHAR(150) NOT NULL,
    role VARCHAR(100) NOT NULL, -- "asesor" "supervisor" "admin"
    email VARCHAR(250) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS customer (
	id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(250) NOT NULL,
    date_birth DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS type_sales (
	id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150),
    description VARCHAR(250),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS sales (
	id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
	cli_id INT NOT NULL,
    type_id INT NOT NULL,
    user_asesor INT NOT NULL,
    inv_code VARCHAR(8) NOT NULL UNIQUE, -- Aleatorio F-M1-001 .... F-M1-999
	inv_price DOUBLE NOT NULL,
	inv_discount DOUBLE NOT NULL DEFAULT 0,
	inv_desc_extra DOUBLE NOT NULL DEFAULT 0,
	inv_promo_desc DOUBLE NOT NULL DEFAULT 0,
	inv_total DOUBLE NOT NULL,
    estado ENUM('Ingresada', 'Aprobada', 'Anulada') DEFAULT 'Ingresada',
	deleted BOOLEAN DEFAULT 0,
	date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_cli FOREIGN KEY (cli_id) REFERENCES customer(id),
    CONSTRAINT fk_type FOREIGN KEY (type_id) REFERENCES type_sales(id),
    CONSTRAINT fk_asesor FOREIGN KEY (user_asesor) REFERENCES user(id)
);

-- Insertar usuarios
INSERT INTO user (name, username, role, email) VALUES
('Juan Pérez', 'juanp', 'asesor', 'juanp@gmail.com'),
('Ana Gómez', 'anag', 'asesor', 'anag@gmail.com'),
('Luis Martínez', 'luism', 'supervisor', 'luism@gmail.com'),
('Carla Fernández', 'carlaf', 'admin', 'admin@gmail.com');
-- Insertar clientes
INSERT INTO customer (name, date_birth) VALUES
('Carlos Ruiz', '1985-04-12'),
('María López', '1990-08-25'),
('Pedro Sánchez', '1978-11-05');
-- Insertar tipos de ventas
INSERT INTO type_sales (name, description) VALUES
('Venta de Casa', 'Venta de casas de hasta 3 habitaciones'),
('Venta de Departamento', 'Departamentos modernos en zona céntrica'),
('Venta de Terreno', 'Lotes y terrenos en distintas zonas');
-- Insertar ventas
INSERT INTO sales (cli_id, type_id, user_asesor, inv_code, inv_price, inv_discount, inv_desc_extra, inv_promo_desc, inv_total, estado, date) VALUES
(1, 1, 1, 'F-M1-001', 120000, 5000, 0, 0, 115000, 'Ingresada', '2025-09-01'),
(2, 2, 2, 'F-M1-002', 80000, 2000, 1000, 0, 77000, 'Aprobada', '2025-09-02'),
(3, 3, 1, 'F-M1-003', 50000, 0, 0, 0, 50000, 'Ingresada', '2025-09-03'),
(1, 2, 2, 'F-M1-004', 90000, 3000, 0, 2000, 85000, 'Aprobada', '2025-09-04'),
(3, 1, 1, 'F-M1-005', 150000, 10000, 0, 0, 140000, 'Ingresada', '2025-09-05');