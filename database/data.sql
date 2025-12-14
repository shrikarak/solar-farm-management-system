
INSERT INTO assets (asset_type, manufacturer, model, installation_date, warranty_information) VALUES
('Solar Panel', 'Canadian Solar', 'CS3W-450MS', '2023-01-15', '25-year linear power output warranty'),
('Inverter', 'SMA', 'Sunny Boy 5.0', '2023-01-15', '10-year warranty');

INSERT INTO sensor_data (asset_id, timestamp, voltage, current, temperature, solar_irradiance, power_output) VALUES
(1, '2024-03-15 10:00:00', 40.5, 11.1, 25.2, 800.5, 450.2),
(2, '2024-03-15 10:00:00', 240.1, 18.7, 30.1, null, 4500.0);

INSERT INTO weather_data (timestamp, temperature, humidity, wind_speed, solar_irradiance) VALUES
('2024-03-15 10:00:00', 25.5, 60.2, 5.5, 805.1);

INSERT INTO kpis (timestamp, performance_ratio, energy_performance_index) VALUES
('2024-03-15 00:00:00', 0.85, 0.92);

INSERT INTO energy_forecasts (timestamp, predicted_generation, predicted_consumption) VALUES
('2024-03-16 00:00:00', 5000.0, 100.0);

INSERT INTO faults (asset_id, timestamp, description, severity, status) VALUES
(1, '2024-03-15 11:00:00', 'Panel temperature exceeding limits', 'High', 'Open');

INSERT INTO maintenance_schedules (asset_id, task_name, due_date, status) VALUES
(2, 'Inverter firmware update', '2024-04-01', 'Scheduled');

INSERT INTO work_orders (fault_id, technician_id, description, status) VALUES
(1, 1, 'Inspect and clean solar panel', 'Assigned');

INSERT INTO users (username, password_hash, role) VALUES
('admin', 'password_hash_admin', 'Manager'),
('technician', 'password_hash_technician', 'Technician'),
('investor', 'password_hash_investor', 'Investor');
