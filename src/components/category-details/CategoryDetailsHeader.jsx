import React from 'react'
import HeroSearch from '../HeroSearch';
import categoriesHero from "../../assets/categories/category_hero.png";

const CategoryDetailsHeader = () => {
  return (
    <div
      className="lg:h-[400px] h-screen relative"
      style={{
        backgroundImage: `url(${categoriesHero})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(0, 0, 0, 0)",
          position: "absolute",
          top: 0,
          bottom: 0,
          left: 0,
          right: 0,
        }}
      ></div>
      <div className="h-full w-full flex flex-col justify-center items-center relative">
        <HeroSearch />
      </div>
    </div>
  );
}

export default CategoryDetailsHeader