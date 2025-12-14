const express = require('express');
const dotenv = require('dotenv');
const bodyParser = require('body-parser');
const cors = require('cors');
const db = require('./db');

dotenv.config();

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Solar Farm Management System Backend');
});

// Assets
app.get('/api/assets', async (req, res) => {
    try {
        const { rows } = await db.query('SELECT * FROM assets');
        res.json(rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// Sensor Data
app.get('/api/sensor-data', async (req, res) => {
    try {
        const { rows } = await db.query('SELECT * FROM sensor_data');
        res.json(rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// Weather Data
app.get('/api/weather-data', async (req, res) => {
    try {
        const { rows } = await db.query('SELECT * FROM weather_data');
        res.json(rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// KPIs
app.get('/api/kpis', async (req, res) => {
    try {
        const { rows } = await db.query('SELECT * FROM kpis');
        res.json(rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// Energy Forecasts
app.get('/api/energy-forecasts', async (req, res) => {
    try {
        const { rows } = await db.query('SELECT * FROM energy_forecasts');
        res.json(rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// Faults
app.get('/api/faults', async (req, res) => {
    try {
        const { rows } = await db.query('SELECT * FROM faults');
        res.json(rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// Maintenance Schedules
app.get('/api/maintenance-schedules', async (req, res) => {
    try {
        const { rows } = await db.query('SELECT * FROM maintenance_schedules');
        res.json(rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// Work Orders
app.get('/api/work-orders', async (req, res) => {
    try {
        const { rows } = await db.query('SELECT * FROM work_orders');
        res.json(rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// Users
app.get('/api/users', async (req, res) => {
    try {
        const { rows } = await db.query('SELECT * FROM users');
        res.json(rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});


app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});