
import { Component, OnInit } from '@angular/core';
import { ApiService } from '../api';

@Component({
  selector: 'app-maintenance-schedules',
  templateUrl: './component.html',
  styleUrls: ['./component.less']
})
export class MaintenanceSchedulesComponent implements OnInit {
  schedules: any[] = [];

  constructor(private apiService: ApiService) { }

  ngOnInit(): void {
    this.apiService.getMaintenanceSchedules().subscribe(data => {
      this.schedules = data;
    });
  }
}
