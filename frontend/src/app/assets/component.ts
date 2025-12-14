import { Component, OnInit } from '@angular/core';
import { ApiService } from '../api';

@Component({
  selector: 'app-assets',
  templateUrl: './component.html',
  styleUrls: ['./component.less']
})
export class AssetsComponent implements OnInit {
  assets: any[] = [];

  constructor(private apiService: ApiService) { }

  ngOnInit(): void {
    this.apiService.getAssets().subscribe(data => {
      this.assets = data;
    });
  }
}