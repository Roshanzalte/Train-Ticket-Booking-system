import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { TrainService } from '../../services/train.service';

@Component({
  selector: 'app-booking',
  standalone: false,
  templateUrl: './booking.component.html',
  styleUrl: './booking.component.css'
})
export class BookingComponent {
  trainId?: number;
  bookingForm !: FormGroup;
  demo: string | undefined;


  constructor(private route: ActivatedRoute, private trainservice: TrainService) { }

  ngOnInit() {

    

    this.bookingForm = new FormGroup({
      passengerName: new FormControl('', [Validators.required]),
      age: new FormControl('', [Validators.required]),
      seatNo: new FormControl('', [Validators.required])
    })
    this.route.paramMap.subscribe(params => {
      this.trainId = Number(params.get('trainId'));
      this.bookingForm.patchValue({ trainId: this.trainId });
      console.log("book id" + this.trainId);
    })

  }

  bookNow() {
    if (this.bookingForm.valid) {

const bookingData = {
      bookingId: 0,
      trainId: this.trainId, // route param
      passengerId: this.bookingForm.value.passengerId,
      travelDate: new Date().toISOString(),
      bookingDate: new Date().toISOString(),
      totalSeats: 1,
      TrainAppBookingPassengers: [
        {
          bookingPassengerId: 0,
          bookingId: 0,
          passengerName: this.bookingForm.value.passengerName,
          seatNo: Number(this.bookingForm.value.seatNo),
          age: Number(this.bookingForm.value.age)
        }
      ]
    };

      this.trainservice.bookTrain(bookingData).subscribe((res: any) => {
        console.log("successfully added", res)
        // alert('successfully booked ticket')
      })
    }
  }
}
