import React, { useRef, useEffect, useState } from "react";

const FirstBlogSection = () => {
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
    <div className="pt-12">
      <h2 className="font-bold text-5xl">Latest News and blogs</h2>
      {blogs.map((category, index) => {
        if (category.id == 1) {
          return (
            <div className="flex items-center gap-5 mt-6">
              <img
                src={category.image}
                alt="blog1"
                className="w-[60%] h-[400px] object-cover rounded-lg"
              />

              <div className="w-[40%] flex flex-col gap-4">
                <span className="uppercase text-sm opacity-70">Featured</span>

                <h3 className="text-5xl uppercase font-bold">
                  <a href={category.slug}>{category.name}</a>
                  <br></br>
                  <span className="uppercase text-sm opacity-70">
                    Admin | {category.created_at}
                  </span>
                </h3>
              </div>
            </div>
          );
        }
      })}
    </div>
  );
}

export default FirstBlogSection
