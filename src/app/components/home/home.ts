import { Component, inject, OnInit } from '@angular/core';
import { Database } from '../../services/database';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  ngOnInit() {
    this._dataservice.getclient().subscribe(console.log)
  }
  _dataservice=inject(Database)


}
