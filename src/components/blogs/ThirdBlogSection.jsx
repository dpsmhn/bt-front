import React, { useRef, useEffect, useState } from "react";
import BlogCard from './BlogCard';

const ThirdBlogSection = () => {
  const [blogs, setCategories] = useState([]);
        const [loading, setLoading] = useState(false);
    
      useEffect(() => {
        setLoading(true);
        fetch("https://bt.kryptonfun.in/api/blogs/")
          .then((response) => response.json())
          .then((json) => setCategories(json))
          .finally(() => {
            setLoading(false);
          });
      }, []);
  return (
    <div className="pb-16">
      <h3 className="text-3xl font-bold uppercase">Design</h3>

      <div className="mt-6 grid grid-cols-3 gap-5">
        
            {blogs.map((category, index) =>{
              if (category.id == 2 || category.id == 3 || category.id == 4)
                return (
                  <div key={index} className="flex flex-col gap-3">
                    <img
                      src={category.image}
                      alt="blog2"
                      className="rounded-lg  object-cover"
                    />
                    <div className="flex flex-col gap-2 px-4">
                      <span className="uppercase text-sm opacity-70">
                        Featured
                      </span>
                      <h3 className="text-2xl uppercase font-bold">
                        <a href={category.slug}>{category.name}</a>
                      </h3>
                      <span className="uppercase text-sm opacity-70">
                        Admin | {category.created_at}
                      </span>
                    </div>
                  </div>
                );
            })
        }
      </div>
    </div>
  );
}

export default ThirdBlogSection
