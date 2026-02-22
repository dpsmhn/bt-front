import React from 'react'
import HeroSearch from '../HeroSearch';
import categoriesHero from '../../assets/categories/category_hero.png'

const CategoriesHero = () => {
  return (
    <div
      className="lg:h-[450px] h-screen relative"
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
        <h1 className="uppercase text-white text-center leading-[50px] text-5xl font-bold">
          Find the best pros in your area
        </h1>
        <p className='text-md text-white mt-2 mb-4 w-[80%] text-center lg:w-auto'>
          Enter a category and location to see a list of verified service
          providers to choose from
        </p>

        <HeroSearch />
      </div>
    </div>
  );
}

export default CategoriesHero
