import React from 'react'
import backgroundImage from '../../assets/second_feature_item_background.png'

const SecondFeatureItem = ({item}) => {
  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <div className="rounded-full bg-gray-100 flex items-center justify-center size-8 border border-black shadow-md">
        {item.id}
      </div>
      <div className="border bg-white rounded-md flex flex-col items-center justify-center gap-2 p-4">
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
        <h3 className="font-semibold text-xl uppercase">{item.title}</h3>
        <p className="opacity-70 text-sm text-center">
          Lorem ipsum dolor sit amet consectetur adipisicing elit
        </p>
      </div>
    </div>
  );
}

export default SecondFeatureItem
