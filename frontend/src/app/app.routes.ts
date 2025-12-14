
import { Routes } from '@angular/router';
import { AssetsComponent } from './assets/component';
import { SensorDataComponent } from './sensor-data/component';
import { WeatherDataComponent } from './weather-data/component';
import { KpisComponent } from './kpis/component';
import { EnergyForecastsComponent } from './energy-forecasts/component';
import { FaultsComponent } from './faults/component';
import { MaintenanceSchedulesComponent } from './maintenance-schedules/component';
import { WorkOrdersComponent } from './work-orders/component';
import { UsersComponent } from './users/component';

export const routes: Routes = [
    { path: 'assets', component: AssetsComponent },
    { path: 'sensor-data', component: SensorDataComponent },
    { path: 'weather-data', component: WeatherDataComponent },
    { path: 'kpis', component: KpisComponent },
    { path: 'energy-forecasts', component: EnergyForecastsComponent },
    { path: 'faults', component: FaultsComponent },
    { path: 'maintenance-schedules', component: MaintenanceSchedulesComponent },
    { path: 'work-orders', component: WorkOrdersComponent },
    { path: 'users', component: UsersComponent },
    { path: '', redirectTo: '/assets', pathMatch: 'full' }
];