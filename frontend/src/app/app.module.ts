
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';

import { AppComponent } from './app.component';
import { AssetsComponent } from './assets/component';
import { SensorDataComponent } from './sensor-data/component';
import { WeatherDataComponent } from './weather-data/component';
import { KpisComponent } from './kpis/component';
import { EnergyForecastsComponent } from './energy-forecasts/component';
import { FaultsComponent } from './faults/component';
import { MaintenanceSchedulesComponent } from './maintenance-schedules/component';
import { WorkOrdersComponent } from './work-orders/component';
import { UsersComponent } from './users/component';

import { routes } from './app.routes';

@NgModule({
  declarations: [
    AppComponent,
    AssetsComponent,
    SensorDataComponent,
    WeatherDataComponent,
    KpisComponent,
    EnergyForecastsComponent,
    FaultsComponent,
    MaintenanceSchedulesComponent,
    WorkOrdersComponent,
    UsersComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    RouterModule.forRoot(routes)
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
