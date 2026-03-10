import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Ipassenger } from '../../models/passenger';
import { LoginService } from '../../services/login.service';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
   passengerForm!: FormGroup

   constructor(private fb: FormBuilder,private regservice:LoginService){
   this.passengerForm= this.fb.group({
        firstName:['',Validators.required],
        lastName:['',Validators.required],
        email:['',[Validators.required,Validators.email]],
        phone:['',[Validators.required,Validators.maxLength(10)]],
        password:['',Validators.required]
    })
   }
    
   onRegister(){
    debugger
       console.log(this.passengerForm.value)
       this.regservice.userRegister(this.passengerForm.value).subscribe((res:any)=>{
        console.log("user register sucessfully",res)
       })
   }
}
