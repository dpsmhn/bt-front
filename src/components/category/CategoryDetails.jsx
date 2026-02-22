import React, { useEffect, useState } from "react";
import CategoriesDetailsAsideLeft from './CategoryDetailsAsideLeft'
import CategoryDetailsAsideRight from './CategoryDetailsAsideRight';
import CategoryDetailsCard from './CategoryDetailsCard';

const CategoryDetails = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const url = location.pathname.split("/");
  useEffect(() => {
    setLoading(true);
    fetch("https://bt.kryptonfun.in/api/sub__categories/" + url[2])
      .then((response) => response.json())
      .then((json) => setCategories(json))
      .finally(() => {
        setLoading(false);
        
      });
      
  }, []);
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
    <div className="grid grid-cols-4 gap-3">
      <CategoriesDetailsAsideLeft />
      {/* <div className='border py-3 col-span-2'></div>
      <div className='border py-3'></div> */}
      <div className="col-span-3">
        {/* This is to show the heading and description of category */}
        <div className="grid grid-cols-3 gap-5 w-full mt-5">
          <div className="col-span-2">
            <h2 className="text-4xl uppercase font-bold">{categories.name}</h2>
            <p className="text-sm opacity-70 mt-2">{categories.description}</p>
          </div>
          <div></div>
        </div>

        <div className="grid grid-cols-3 gap-5 w-full mt-5">
          {/* This is to show the list */}
          <div className="col-span-2 py-2 flex flex-col gap-5">
            {Array.from({ length: 1 }).map((vendor, index) => {
              return <CategoryDetailsCard key={index} />;
            })}
            {/* <CategoryDetailsCard/> */}
          </div>

          <CategoryDetailsAsideRight />
        </div>
      </div>
    </div>
  );

}

export default CategoryDetails
