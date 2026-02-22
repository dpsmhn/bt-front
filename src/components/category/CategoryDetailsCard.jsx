import React, { useEffect, useState } from "react";
import {Button} from "@/components/ui/button";
import { Star } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';

const CategoryDetailsCard = () => {
    const [loading, setLoading] = useState(false);
  
   const url = location.pathname.split("/");
  const [vendors, setvendors] = useState([]);
    useEffect(() => {
      setLoading(true);
      fetch(
        "https://bt.kryptonfun.in/api/vendorsbyCat/" +
          url[2])
      
        .then((response) => response.json())
        .then((json) => setvendors(json))
        .finally(() => {
          setLoading(false);
        });
    }, []);
  return (
    <p className="" >
      {vendors.map((vendor, index) => {
        return (
          <Link to={"/categories/flooring/details"} className=" divide-y">
            {/* border rounded p-5 */}
            <div className="flex items-start gap-3 pb-5">
              <img
                src="https://picsum.photos/200"
                alt="placeholder"
                className="size-32 rounded-lg"
              />
              <div className="flex flex-col gap-3">
                <h3 className="uppercase text-xl font-bold">
                  {vendor.company_name}
                </h3>
                <div className="flex items-center gap-5 text-sm">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, index) => {
                      return (
                        <div key={index} className="p-0.5 bg-gray-200">
                          <Star weight="fill" className="text-yellow-500" />
                        </div>
                      );
                    })}
                  </div>
                  <p>97%</p>
                  <p>35 reviews</p>
                  <p className="px-6 py-0.5 bg-primary text-white rounded">
                    Toronto
                  </p>
                </div>
                <p className="text-sm opacity-70">{vendor.description}</p>
              </div>
            </div>
            <div className="pt-3 flex items-center gap-4">
              <p className="py-1 bg-gray-200 text-gray-500 text-xs px-2 rounded">
                Architects
              </p>
              <p className="py-1 bg-gray-200 text-gray-500 text-xs px-2 rounded">
                Basement Renovation
              </p>
              <p className="py-1 bg-gray-200 text-gray-500 text-xs px-2 rounded">
                Bathroom Renovation
              </p>
              <button className="text-xs flex-grow py-2 border px-2 rounded border-black">
                Request Cancellation
              </button>
            </div>
            <hr style={{margin:"20px"}}></hr>
          </Link>
        );
      })}
    </p>
  );
}

export default CategoryDetailsCard
