import { Component } from '@angular/core';
import { LoginService } from '../../services/login.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  constructor(private logservice :LoginService,private router :Router){}
     loginObj = {
         phone:'',
         password:''
     }
     onLogin(form:any){
        this.logservice.UserLogin(this.loginObj).subscribe((res:any)=>{
          if(res.result == true){
            // alert("login sucess")
            this.router.navigate(['/home'])
          }
          else{
            alert("check phone no or Passord")
          }

        })
     }
    
}
