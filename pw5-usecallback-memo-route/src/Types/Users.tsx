
export type Users ={

    id:number;
    name:string;
    email:string;
    phone:number;
    website:string;
    address:Address;
    

}

 type Address={
    street:string;
    suite:string; 
    city: string;
    zipcode:number
    geo:Geo;
}
type Geo={
 lat:number;
 lng:number;
}

