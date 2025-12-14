
import { Component, OnInit } from '@angular/core';
import { ApiService } from '../api';

@Component({
  selector: 'app-faults',
  templateUrl: './component.html',
  styleUrls: ['./component.less']
})
export class FaultsComponent implements OnInit {
  faults: any[] = [];

  constructor(private apiService: ApiService) { }

  ngOnInit(): void {
    this.apiService.getFaults().subscribe(data => {
      this.faults = data;
    });
  }
}
