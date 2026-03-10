export interface Station{
    stationID:number;
   stationName:string;
   stationCode:string;
}
export class IStation{
    fromStationId:number;
    toStationId:number;
    dateOfTravel:String;

    constructor(){
this.fromStationId =0;
this.toStationId =0;
this.dateOfTravel = '';
    }
}

