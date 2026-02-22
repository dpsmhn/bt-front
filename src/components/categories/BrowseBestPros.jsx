import React from 'react'
import backgroundImage from '../../assets/second_feature_item_background.png'
import searchIcon from '../../assets/icons/search_icon.svg'
import selectIcon from '../../assets/icons/categories/select_icon.svg'
import connectIcon from '../../assets/icons/categories/connect_icon.svg'

const BrowseBestPros = () => {

    const browseOptions = [
      {
        id: 1,
        title: "Search",
        image: searchIcon,
        text: "Start by choosing the category that fits your project needs",
      },
      {
        id: 2,
        title: "Select",
        image: selectIcon,
        text: "Choose the best pro from a curated list of verified pros in your area",
      },
      {
        id: 3,
        title: "Connect",
        image: connectIcon,
        text: "Connect with pros directly to discuss your project details",
      },
    ];

  return (
    <div className="pb-16">
      <div className="w-4/5 mx-auto">
        <h2 className="uppercase text-center text-4xl font-bold">
          How builder talks Helps You Browse The Best Pros
        </h2>
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-5">
            {
                browseOptions.map((item,index)=>{
                    return (
                      <div
                        key={index}
                        className="bg-white rounded-md flex flex-col items-center justify-center gap-2 p-4"
                      >
                        <div
                          className="text-sm rounded-full size-16 p-2 flex items-center justify-center"
                          style={{
                            backgroundImage: `url(${backgroundImage})`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            backgroundRepeat: "no-repeat",
                          }}
                        >
                          <img src={item.image} alt="icon" className="size-8" />
                        </div>
                        <h3 className="font-bold text-2xl uppercase">
                          {item.title}
                        </h3>
                        <p className="opacity-70 text-sm text-center lg:w-[60%]">
                          {item.text}
                        </p>
                      </div>
                    );
                })
            }
          
        </div>
      </div>
    </div>
  );
}

export default BrowseBestPros
