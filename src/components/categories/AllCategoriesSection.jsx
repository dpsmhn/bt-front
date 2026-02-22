import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom/client";

const AllCategoriesSection = () => {
  const [allCategories, setCategories] = useState([]);
      const [loading, setLoading] = useState(false);
  
    useEffect(() => {
      setLoading(true);
      fetch("https://bt.kryptonfun.in/api/categories/")
        .then((response) => response.json())
        .then((json) => setCategories(json))
        .finally(() => {
          setLoading(false);
        });
    }, []);
   
   
  const shoot = (id) => {

     setLoading(true);
     fetch(
       "https://bt.kryptonfun.in/api/get_categoriesbyid/"+id
     )
       .then((response) => response.json())
       .then((json) => setCategories(json))
       .finally(() => {
         setLoading(false);
       });
  };
    return (
    <div className='hidden lg:block'>
      <h3 className='text-2xl font-semibold'>All Categories</h3>
      <div className='mt-4 flex flex-col gap-4'>
        {
            allCategories.map(category=>{
                return (
                  <p
                    onClick={() => shoot(category.id)}
                    key={category.id}
                    className="text-sm"
                  >
                    {category.name}
                  </p>
                );
            })
        }
      </div>
    </div>
  )
}
 
export default AllCategoriesSection
