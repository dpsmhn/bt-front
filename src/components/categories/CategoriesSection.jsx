import React, { useEffect, useState } from "react";
import AllCategoriesSection from './AllCategoriesSection'
import PopularCategoriesSection from './PopularCategoriesSection'
import FindProSection from './FindProSection';
import StaggeredDropDown from '../ui/DropDown';
import { Link } from "react-router-dom";

const CategoriesSection = () => {
   const [allCategories, setCategories] = useState([]);
        const [loading, setLoading] = useState(false);
        const [popularCategories, setsubCategories] = useState([]);
        const apiUrl = import.meta.env.VITE_API_URL;

      
      useEffect(() => {
        setLoading(true);
        fetch(apiUrl + "categories/", { withCredentials: true })
          .then((response) => response.json())
          .then((json) => setCategories(json))
          .finally(() => {
            setLoading(false);
          });
      }, []);
    
      const shoot = (id) => {
      setLoading(true);
       fetch(apiUrl +"sub_all_categories/" +
           id
       )
         .then((response) => response.json())
         .then((json) => setsubCategories(json))
         .finally(() => { 
           setLoading(false);
         });
    };
       
      useEffect(() => {
        setLoading(true);
        fetch(
          apiUrl +"subcategories/"
        )
          .then((response) => response.json())
          .then((json) => setsubCategories(json))
          .finally(() => {
            setLoading(false);
          });
      }, []);
  return (
    <div className="lg:py-16 py-12">
      <div className="w-4/5 mx-auto ">
        <div className="flex flex-col lg:flex-row items-start justify-between">
          <div className="hidden lg:block">
            <h3 className="text-2xl font-semibold">All Categories</h3>
            <div className="mt-4 flex flex-col gap-4">
              {allCategories.map((category) => {
                return (
                  <p
                    onClick={() => shoot(category.id)}
                    key={category.id}
                    className="text-sm cats-left"
                  >
                    {category.name}
                  </p>
                );
              })}
            </div>
          </div>
        


           <div className="">
                <h3 className="text-3xl lg:text-2xl font-semibold uppercase">Popular Categories</h3>
                <div className="mt-4 grid grid-cols-1 lg:grid-cols-3 gap-4">
                  {popularCategories.map((category,index)=>{
                      return (
                        <Link
                          to={category.slug}
                          className="border p-2 flex items-center gap-1 rounded w-full lg:w-[270px]"
                          key={index}
                        >
                          <img
                            src={category.image}
                            alt="image"
                            className="w-20 h-16 rounded object-cover"
                          />
                          <p className="px-2">{category.name}</p>
                        </Link>
                      );
                  })}
                      
                </div>
              </div>    
        </div>
      </div>
    </div>
  );
}

export default CategoriesSection
