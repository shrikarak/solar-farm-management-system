
CREATE TABLE assets (
    id SERIAL PRIMARY KEY,
    asset_type VARCHAR(100) NOT NULL,
    manufacturer VARCHAR(255),
    model VARCHAR(255),
    installation_date DATE,
    warranty_information TEXT
);

CREATE TABLE sensor_data (
    id SERIAL PRIMARY KEY,
    asset_id INTEGER REFERENCES assets(id),
    timestamp TIMESTAMPTZ NOT NULL,
    voltage DECIMAL,
    current DECIMAL,
    temperature DECIMAL,
    solar_irradiance DECIMAL,
    power_output DECIMAL
);

CREATE TABLE weather_data (
    id SERIAL PRIMARY KEY,
    timestamp TIMESTAMPTZ NOT NULL,
    temperature DECIMAL,
    humidity DECIMAL,
    wind_speed DECIMAL,
    solar_irradiance DECIMAL
);

CREATE TABLE kpis (
    id SERIAL PRIMARY KEY,
    timestamp TIMESTAMPTZ NOT NULL,
    performance_ratio DECIMAL,
    energy_performance_index DECIMAL
);

CREATE TABLE energy_forecasts (
    id SERIAL PRIMARY KEY,
    timestamp TIMESTAMPTZ NOT NULL,
    predicted_generation DECIMAL,
    predicted_consumption DECIMAL
);

CREATE TABLE faults (
    id SERIAL PRIMARY KEY,
    asset_id INTEGER REFERENCES assets(id),
    timestamp TIMESTAMPTZ NOT NULL,
    description TEXT,
    severity VARCHAR(50),
    status VARCHAR(50) DEFAULT 'Open'
);

CREATE TABLE maintenance_schedules (
    id SERIAL PRIMARY KEY,
    asset_id INTEGER REFERENCES assets(id),
    task_name VARCHAR(255) NOT NULL,
    due_date DATE,
    status VARCHAR(50) DEFAULT 'Scheduled'
);

CREATE TABLE work_orders (
    id SERIAL PRIMARY KEY,
    fault_id INTEGER REFERENCES faults(id),
    technician_id INTEGER,
    description TEXT,
    status VARCHAR(50) DEFAULT 'Assigned'
);

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL
);
