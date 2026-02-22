import React from 'react'

const BlogCard = () => {
  return (
    <div className="flex flex-col gap-3">
      <img
        src="https://picsum.photos/id/37/300/300"
        alt="blog2"
        className="rounded-lg h-[300px] object-cover"
      />
      <div className="flex flex-col gap-2 px-4">
        <span className="uppercase text-sm opacity-70">Featured</span>
        <h3 className="text-3xl uppercase font-bold">
          How builder talks Reviews Work?
        </h3>
        <span className="uppercase text-sm opacity-70">
          Bodhirupa Raha | December 18,2023
        </span>
      </div>
    </div>
  );
}

export default BlogCard
