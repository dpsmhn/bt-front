import React, { useRef, useEffect, useState } from "react";

const FourthBlogSection = () => {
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
      <h3 className="text-3xl font-bold uppercase">Lifestyle</h3>

      <div className="mt-6 grid grid-cols-2 gap-5">
        {blogs.map((category, index)=>{
                  if (category.id == 5 )
                    return (
                      <div className="flex flex-col gap-3">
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
                            {" "}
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

        <div className='grid grid-rows-2 gap-5'>
            
                {blogs.map((category, index)=>{
                  if (category.id == 6 || category.id == 7)
                    return (
                      <div key={index} className="flex items-center">
                        <img
                          src={category.image}
                          alt="blog2"
                          className="rounded-lg  object-cover w-[60%] h-auto"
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
    </div>
  );
}

export default FourthBlogSection
