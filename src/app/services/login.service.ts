import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  constructor(private http:HttpClient){ }

  apiUrl ="https://freeapi.miniprojectideas.com/api/TrainApp"

  UserLogin(obj :any){
    return this.http.post(`${this.apiUrl}/${'Login'}`,obj)
  }
  userRegister(obj:any){
  return this.http.post(`${this.apiUrl}/${'/AddUpdatePassengers'}`,obj)
  }
}
