DROP TABLE IF EXISTS alumnos CASCADE;
DROP TABLE IF EXISTS carreras CASCADE;

CREATE TABLE carreras (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL
);

CREATE TABLE alumnos (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    telefono VARCHAR(50),
    nacionalidad VARCHAR(50),
    carrera_id INT REFERENCES carreras(id) ON DELETE SET NULL
);

INSERT INTO carreras (nombre) VALUES 
('Ingeniería en Sistemas'), 
('Licenciatura en Marketing'), 
('Licenciatura en Periodismo'), 
('Abogacía');

GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO admin_db;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO admin_db;
