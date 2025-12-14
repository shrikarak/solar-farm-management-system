
import { Component, OnInit } from '@angular/core';
import { ApiService } from '../api';

@Component({
  selector: 'app-sensor-data',
  templateUrl: './component.html',
  styleUrls: ['./component.less']
})
export class SensorDataComponent implements OnInit {
  sensorData: any[] = [];

  constructor(private apiService: ApiService) { }

  ngOnInit(): void {
    this.apiService.getSensorData().subscribe(data => {
      this.sensorData = data;
    });
  }
}
