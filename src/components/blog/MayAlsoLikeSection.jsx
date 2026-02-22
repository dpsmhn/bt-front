import React from 'react'

const MayAlsoLikeSection = () => {
  return (
    <div className="py-16">
      <h3 className="text-3xl font-bold uppercase">You may also like</h3>

      <div className="mt-6 grid grid-cols-3 gap-5">
        {Array.from({ length: 3 }).map((_, index) => {
          return (
            <div key={index} className="flex flex-col gap-3">
              <img
                src="https://picsum.photos/id/37/300/300"
                alt="blog2"
                className="rounded-lg  object-cover"
              />
              <div className="flex flex-col gap-2 px-4">
                <span className="uppercase text-sm opacity-70">Featured</span>
                <h3 className="text-2xl uppercase font-bold">
                  How builder talks Reviews Work?
                </h3>
                <span className="uppercase text-sm opacity-70">
                  Bodhirupa Raha | December 18,2023
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default MayAlsoLikeSection
