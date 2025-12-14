
# Solar Farm Management System

This web application is designed to manage solar farms, providing real-time monitoring, performance analysis, and maintenance management.

## Functionalities

### Core Features
- **Real-time Monitoring & Visualization:** Customizable dashboards for real-time data from sensors, inverters, and weather stations.
- **Data Acquisition and Storage:** Robust data pipelines for ingesting, processing, and storing large volumes of data.
- **Performance Analysis & Optimization:** KPI calculation, energy generation forecasting, and shading analysis.
- **Fault Detection and Alert Management:** Anomaly detection, alert system, and ticketing for work orders.
- **Asset and Maintenance Management:** Detailed asset registry and preventative maintenance scheduling.
- **Mobile Workforce Support:** Mobile access for field technicians with offline capabilities.
- **Reporting and Financial Management:** Automated reports on energy production, environmental impact, and financial performance.
- **User and Access Management:** Secure authentication and role-based access controls.
- **Security and Compliance:** Data encryption, secure communication, and audit logging.

## Deployment Guide

### Prerequisites
- Node.js
- Angular CLI
- PostgreSQL

### Backend Setup
1. Navigate to the `backend` directory.
2. Install dependencies: `npm install`
3. Create a `.env` file with your database credentials.
4. Start the server: `node index.js`

### Frontend Setup
1. Navigate to the `frontend` directory.
2. Install dependencies: `npm install`
3. Start the application: `ng serve`

### Database Setup
1. Create a PostgreSQL database.
2. Run the `database/schema.sql` script to create the tables.
3. Run the `database/data.sql` script to pre-fill the database with sample data.

## Copyright
Copyright 2025 Shrikara Kaudambady
