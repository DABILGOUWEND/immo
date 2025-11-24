import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Database {
  _http=inject(HttpClient)
  constructor(){

  }
  getclient():Observable<any[]>
  {
    const myheaders = new HttpHeaders({
      "authorization": "jdjssmmqqsjdfhskdsd48884441111#####"
    });
    return this._http.get<any[]>('/api/clients',{
      headers: myheaders
    }
    )
  }
  
}
