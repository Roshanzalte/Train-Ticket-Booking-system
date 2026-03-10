import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { train } from '../models/train';


@Injectable({
  providedIn: 'root'
})
export class TrainService {

  constructor(private http:HttpClient) { }

  apiUrl ="https://freeapi.miniprojectideas.com/api/TrainApp/GetTrainsBetweenStations"
   apiurl1="https://freeapi.miniprojectideas.com/api/TrainApp"

  SearchTrains(fromStationId :number,toStationId:number,date:string){
       const url=`${this.apiUrl}?departureStationId=${fromStationId}&arrivalStationId=${toStationId}&departureDate=${date}`;
    return this.http.get(url);
      }

  bookTrain(booking:any){
    return this.http.post(`${this.apiurl1}/BookTrain`,booking)
  }

}
