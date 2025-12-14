import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private baseUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) { }

  getAssets(): Observable<any> {
    return this.http.get(`${this.baseUrl}/assets`);
  }

  getSensorData(): Observable<any> {
    return this.http.get(`${this.baseUrl}/sensor-data`);
  }

  getWeatherData(): Observable<any> {
    return this.http.get(`${this.baseUrl}/weather-data`);
  }

  getKpis(): Observable<any> {
    return this.http.get(`${this.baseUrl}/kpis`);
  }

  getEnergyForecasts(): Observable<any> {
    return this.http.get(`${this.baseUrl}/energy-forecasts`);
  }

  getFaults(): Observable<any> {
    return this.http.get(`${this.baseUrl}/faults`);
  }

  getMaintenanceSchedules(): Observable<any> {
    return this.http.get(`${this.baseUrl}/maintenance-schedules`);
  }

  getWorkOrders(): Observable<any> {
    return this.http.get(`${this.baseUrl}/work-orders`);
  }

  getUsers(): Observable<any> {
    return this.http.get(`${this.baseUrl}/users`);
  }
}