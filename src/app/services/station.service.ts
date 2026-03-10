import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Station } from '../models/station';

@Injectable({
  providedIn: 'root'
})
export class StationService {

  constructor(private http:HttpClient) {}

  apiUrl="https://freeapi.gerasim.in/api/TrainApp"

  GetAllStations():Observable<Station[]>{
      return this.http.get<Station[]>(`${this.apiUrl}/GetAllStations`)
  }

}
