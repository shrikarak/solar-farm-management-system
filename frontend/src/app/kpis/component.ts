
import { Component, OnInit } from '@angular/core';
import { ApiService } from '../api';

@Component({
  selector: 'app-kpis',
  templateUrl: './component.html',
  styleUrls: ['./component.less']
})
export class KpisComponent implements OnInit {
  kpis: any[] = [];

  constructor(private apiService: ApiService) { }

  ngOnInit(): void {
    this.apiService.getKpis().subscribe(data => {
      this.kpis = data;
    });
  }
}
