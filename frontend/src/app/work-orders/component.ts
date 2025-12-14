
import { Component, OnInit } from '@angular/core';
import { ApiService } from '../api';

@Component({
  selector: 'app-work-orders',
  templateUrl: './component.html',
  styleUrls: ['./component.less']
})
export class WorkOrdersComponent implements OnInit {
  workOrders: any[] = [];

  constructor(private apiService: ApiService) { }

  ngOnInit(): void {
    this.apiService.getWorkOrders().subscribe(data => {
      this.workOrders = data;
    });
  }
}
