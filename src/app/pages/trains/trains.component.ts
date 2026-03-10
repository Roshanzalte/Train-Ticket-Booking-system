import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { __param } from 'tslib';
import { Station } from '../../models/station';
import { TrainService } from '../../services/train.service';
import { train } from '../../models/train';
import { from } from 'rxjs';
import to from '@angular/common/locales/to';

@Component({
  selector: 'app-trains',
  standalone: false,
  templateUrl: './trains.component.html',
  styleUrl: './trains.component.css'
})
export class TrainsComponent {
  fromStation: Station | null = null;
  toStation: Station | null = null;
  travelDate: string | null = null;
  trainList: train[]=[];
  
  constructor(private route: ActivatedRoute, private trainservice: TrainService,private router:Router) { }
   ngOnInit(){
    this.route.params.subscribe(params =>{
      const from =params['fromStationId'];
      const to =params['toStationId'];
      const date =params['dateOfTravel']
       this.findTrains (from,to,date);
    })
   }
  findTrains(from :number,to:number,date:string){
        this.trainservice.SearchTrains(from,to,date).subscribe((res :any)=>{
          this.trainList = res.data;
          console.log(this.trainList)
        })
  }

  book(train:any){
    console.log(train.trainId)
     this.router.navigate(['/booking',train.trainId])
  }
}