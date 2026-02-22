import React, { useEffect, useState } from "react";
import { Card, CardContent, CardFooter, CardHeader } from '../../ui/card';
import { Button } from '../../ui/button';
import { Separator } from '../../ui/separator';
import StaticMap from '../../../assets/company-profile/staticmap.png';

const ServiceAreaTabContent = () => {
 const [postalcode, setPostalcode] = useState([]);
   const [loading, setLoading] = useState(false);
   
   function GetCity() {
     const [postalcode, setPostalcode] = useState(null);
     const [loading, setLoading] = useState(false);

     useEffect(() => {
       const fetchCity = async () => {
         setLoading(true);
         const url =
           "https://maps.googleapis.com/maps/api/geocode/json?address=" +
           localStorage.getItem("postal_code") +
           "&sensor=true&key=AIzaSyCvDPcLz2gJWnvt6yC2a4rGA_ZK3d3a1LY";

         try {
           const response = await fetch(url);
           const json = await response.json();
           setPostalcode(json);
         } catch (error) {
           console.error("Error fetching city data:", error);
         } finally {
           setLoading(false);
         }
       };

       fetchCity();
     }, []); // Empty dependency array means it runs only once on mount

     if (loading) return <p>Loading...</p>;
     if (
       !postalcode ||
       !postalcode.results ||
       postalcode.results.length === 0
     ) {
       return <p>No address found</p>;
     }

     return <p>{postalcode.results[0].formatted_address}</p>;
   }
   //console.log(postalcode["results"][0]["formatted_address"]);
    const imageURl = "https://maps.googleapis.com/maps/api/staticmap?center="+ localStorage.getItem("postal_code")+"&zoom=9&size=200x200&key=AIzaSyCvDPcLz2gJWnvt6yC2a4rGA_ZK3d3a1LY"
 
  return (
    <Card className="px-6">
      <CardHeader className="px-0">
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-1.5">
            <h3 className="uppercase font-semibold text-2xl">
              Your Service Areas
            </h3>
            <p className="text-sm opacity-70">
              Your company will be found in searches in the following service
              areas:
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant={"outline"}
              className="border-green-500 text-green-500 hover:text-green-500"
            >
              View my listing
            </Button>
            <Button className="bg-green-500 hover:bg-green-600">
              Add new Service Area
            </Button>
          </div>
        </div>
      </CardHeader>
      <Separator />
      <CardContent className="px-0 mt-6 grid grid-cols-4 gap-6 border rounded-md p-3 items-start">
        <div className="space-y-2">
          <h3 className="font-semibold text-xl">My Service Area</h3>
          <img src={imageURl} alt="" />
        </div>

        <div className="space-y-2">
          <h3 className="font-semibold text-xl">Address</h3>
          <p className="opacity-70 text-sm">
            {GetCity()} {localStorage.getItem("postal_code")}
          </p>
        </div>

        <div className="space-y-2">
          <h3 className="font-semibold text-xl">Contact Information</h3>
          <div className="text-sm opacity-70">
            <p className="text-sm">
              <span className="dashboard_user">
                {" "}
                {localStorage.getItem("first_name")}{" "}
                {localStorage.getItem("last_name")}
              </span>
            </p>
            <p>{localStorage.getItem("email")}</p>
            <p>{localStorage.getItem("mobile")}</p>
          </div>
        </div>

        <div className="flex items-center justify-end">
          <p className="text-sm text-primary">Edit Info</p>
        </div>
      </CardContent>
      <CardFooter></CardFooter>
    </Card>
  );
}

export default ServiceAreaTabContent
