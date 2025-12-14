
import { Component, OnInit } from '@angular/core';
import { ApiService } from '../api';

@Component({
  selector: 'app-energy-forecasts',
  templateUrl: './component.html',
  styleUrls: ['./component.less']
})
export class EnergyForecastsComponent implements OnInit {
  forecasts: any[] = [];

  constructor(private apiService: ApiService) { }

  ngOnInit(): void {
    this.apiService.getEnergyForecasts().subscribe(data => {
      this.forecasts = data;
    });
  }
}
