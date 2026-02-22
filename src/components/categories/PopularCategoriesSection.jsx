import React, { useEffect, useState } from "react";
import image from '../../assets/second_feature_bg.jpeg'
import popularCategory1 from '../../assets/categories/popular_category_1.png'
import popularCategory2 from '../../assets/categories/popular_category_2.png'
import popularCategory3 from "../../assets/categories/popular_category_3.png";
import popularCategory4 from "../../assets/categories/popular_category_4.png";
import popularCategory5 from "../../assets/categories/popular_category_5.png";
import popularCategory6 from "../../assets/categories/popular_category_6.png";
import popularCategory7 from "../../assets/categories/popular_category_7.png";
import popularCategory8 from "../../assets/categories/popular_category_8.png";
// import popularCategory9 from '../../assets/categories/popular_category_9.svg'
import popularCategory10 from "../../assets/categories/popular_category_10.png";
// import popularCategory11 from '../../assets/categories/popular_category_11.svg'
import popularCategory12 from "../../assets/categories/popular_category_12.png";
import popularCategory13 from "../../assets/categories/popular_category_13.png";
import popularCategory14 from "../../assets/categories/popular_category_14.png";
import popularCategory15 from "../../assets/categories/popular_category_15.png";
import popularCategory16 from "../../assets/categories/popular_category_16.png";
import popularCategory17 from "../../assets/categories/popular_category_17.png";
import popularCategory18 from "../../assets/categories/popular_category_18.png";
import popularCategory19 from "../../assets/categories/popular_category_19.png";
import popularCategory20 from "../../assets/categories/popular_category_20.png";
import popularCategory21 from "../../assets/categories/popular_category_21.png";
import popularCategory22 from "../../assets/categories/popular_category_22.png";
import popularCategory23 from "../../assets/categories/popular_category_23.png";
import popularCategory24 from "../../assets/categories/popular_category_24.png";
import { Link } from 'react-router-dom';

const PopularCategoriesSection = () => {
  const [popularCategories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch("https://bt.kryptonfun.in/api/subcategories/")
      .then((response) => response.json())
      .then((json) => setCategories(json))
      .finally(() => {
        setLoading(false);
      });
  }, []);
    // const popularCategories = [
    //   { id: 1, name: "Construction & Renovations", image: popularCategory1 },
    //   {
    //     id: 2,
    //     name: "Architects, Builders & Engineers",
    //     image: popularCategory2,
    //   },
    //   { id: 3, name: "Landscape & Garden", image: popularCategory3 },
    //   { id: 4, name: "Electrical & Home Theatre", image: popularCategory4 },
    //   { id: 5, name: "Cleaning Service", image: popularCategory5 },
    //   { id: 6, name: "Chimney Build & Repair", image: popularCategory6 },
    //   { id: 7, name: "Flooring", image: popularCategory7 },
    //   { id: 8, name: "Handyman Services", image: popularCategory8 },
    //   { id: 9, name: "Heating & Furnaces", image: popularCategory8 },
    //   { id: 10, name: "Plumbing", image: popularCategory10 },
    //   { id: 11, name: "Roofing", image: popularCategory10 },
    //   { id: 12, name: "Walls & Ceilings", image: popularCategory12 },
    //   { id: 13, name: "Windows & Doors", image: popularCategory13 },
    //   { id: 14, name: "Carpentry & Woodworking", image: popularCategory14 },
    //   { id: 15, name: "Decorators & Designers", image: popularCategory15 },
    //   { id: 16, name: "Foundations", image: popularCategory16 },
    //   { id: 17, name: "Furniture", image: popularCategory17 },
    //   { id: 18, name: "Garage", image: popularCategory18 },
    //   { id: 19, name: "Green Home Improvement", image: popularCategory19 },
    //   { id: 20, name: "Moving & Storage", image: popularCategory20 },
    //   { id: 21, name: "Safety", image: popularCategory21 },
    //   { id: 22, name: "Siding", image: popularCategory22 },
    //   { id: 23, name: "Specialty Services", image: popularCategory23 },
    //   { id: 24, name: "Tile & Stone", image: popularCategory24 },
    // ];

  return (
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
  );
}

export default PopularCategoriesSection

