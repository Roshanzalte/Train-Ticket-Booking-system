export interface Ibooking
{
  bookingId: string,
  trainId: number,
  passengerId: number,
  travelDate: string,
  bookingDate: string,
  totalSeats: number,
  TrainAppBookingPassengers: [
    {
      bookingPassengerId: number,
      bookingId: number,
      passengerName: string,
      seatNo: number,
      age: number
    }
  ]
}