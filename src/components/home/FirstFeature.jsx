import React, { useEffect, useState } from "react";
import image from "../../assets/builder_talks_hero.jpeg";
import EmblaCarousel from "./carousel/Carousel";
import "../../components/home/carousel/embla.css";
import fourthFeature1 from '../../assets/fourth_feature_1.svg'

import image83 from '../../assets/top_projects_images/image 83.png'
import image84 from '../../assets/top_projects_images/image 84.png'
import image85 from '../../assets/top_projects_images/image 85.png'
import image86 from '../../assets/top_projects_images/image 86.png'

import image87 from '../../assets/top_projects_images/image 87.png'
import image88 from '../../assets/top_projects_images/image 88.png'
import image89 from '../../assets/top_projects_images/image 89.png'
import image90 from '../../assets/top_projects_images/image 90.png'
import image91 from '../../assets/top_projects_images/image 91.png'
import image92 from '../../assets/top_projects_images/image 92.png'
import image93 from '../../assets/top_projects_images/image 93.png'
import image94 from '../../assets/top_projects_images/image 94.png'
import image95 from '../../assets/top_projects_images/image 95.png'
import image96 from '../../assets/top_projects_images/image 96.png'


const responsive = {
  superLargeDesktop: {
    breakpoint: { max: 4000, min: 3000 },
    items: 5,
    slidesToSlide: 1,
  },
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 5,
    slidesToSlide: 1,
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 2,
    slidesToSlide: 1,
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 1,
    slidesToSlide: 1,
  },
};

  
const OPTIONS = { loop: true };
const SLIDE_COUNT = 8;
// const SLIDES = [
//   {
//     id: 1,
//     image: image83,
//     text: "Bathroom Renovations",
//   },
//   {
//     id: 2,
//     image: image84,
//     text: "Install Asphalt Shingle Roofing",
//   },
//   {
//     id: 3,
//     image: image85,
//     text: "Trim or Remove Trees or Shrubs",
//   },
//   {
//     id: 4,
//     image: image86,
//     text: "Local Moving Services",
//   },
//   {
//     id: 5,
//     image: image87,
//     text: "Build Deck or Porch",
//   },
//   {
//     id: 6,
//     image: image88,
//     text: "Basement Renovations",
//   },
//   {
//     id: 7,
//     image: image89,
//     text: "Electrical & Home Theatre",
//   },
//   {
//     id: 8,
//     image: image90,
//     text: "Cleaning Service",
//   },
//   {
//     id: 9,
//     image: image91,
//     text: "Chimney Build & Repair",
//   },
//   {
//     id: 10,
//     image: image92,
//     text: "Heating & Furnaces",
//   },
//   {
//     id: 11,
//     image: image93,
//     text: "Plumbing",
//   },
//   {
//     id: 12,
//     image: image94,
//     text: "Windows & Doors",
//   },
//   {
//     id: 13,
//     image: image95,
//     text: "Garage",
//   },
//   {
//     id: 14,
//     image: image96,
//     text: "Green Home Improvement",
//   },
// ];

const FirstFeature = () => {
  const [SLIDES, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch(
      "https://bt.kryptonfun.in/api/subcategories/"
    )
      .then((response) => response.json())
      .then((json) => setCategories(json))
      .finally(() => {
        setLoading(false);
      });
  }, []);
  return (
    <div className="py-16">
      <div className="w-4/5 mx-auto">
        <h2 className="font-semibold text-3xl uppercase">
          Trending Summer Projects
        </h2>

        {/* <div className="grid grid-cols-6 gap-5 mt-6">
            {
                Array.from({length: 6}).map((_, index) => {
                    return (
                      <div key={index} className="border rounded-md p-2 flex flex-col gap-2">
                        <p className="text-sm">Bathroom Renovations</p>
                        <img
                          src={image}
                          alt="image"
                          className="rounded-tl-[80px] rounded-r-lg rounded-bl-lg h-[160px] object-cover"
                        />
                      </div>
                    );
                })
            }
        </div> */}
        <div className="mt-6">
          <EmblaCarousel slides={SLIDES} options={OPTIONS} />
        </div>
      </div>
    </div>
  );
};

export default FirstFeature;
