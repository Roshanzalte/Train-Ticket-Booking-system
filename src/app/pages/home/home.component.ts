import { Component } from '@angular/core';
import { StationService } from '../../services/station.service';
import { TrainService } from '../../services/train.service';
import { Station } from '../../models/station';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  stations: Station[] = [];

  fromStation: Station | null = null;
  toStation: Station | null = null;
  travelDate: string | null = null;

  constructor(private service: StationService,
    private trainservice: TrainService, private router: Router) { }

  ngOnInit() {
    this.service.GetAllStations().subscribe((res: any) => {
      this.stations = res.data;
      console.log(res)
    })
  }
  searchTrains() {
  console.log(this.fromStation,this.toStation,this.travelDate)
    if (!this.fromStation || !this.toStation || !this.travelDate) {
      console.log("all field are required")
    }
    else{
      this.router.navigate(['/trains',this.fromStation,this.toStation,this.travelDate])
    }
  }
}

