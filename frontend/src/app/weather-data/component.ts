
import { Component, OnInit } from '@angular/core';
import { ApiService } from '../api';

@Component({
  selector: 'app-weather-data',
  templateUrl: './component.html',
  styleUrls: ['./component.less']
})
export class WeatherDataComponent implements OnInit {
  weatherData: any[] = [];

  constructor(private apiService: ApiService) { }

  ngOnInit(): void {
    this.apiService.getWeatherData().subscribe(data => {
      this.weatherData = data;
    });
  }
}
