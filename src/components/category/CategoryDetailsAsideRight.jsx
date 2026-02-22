import React from 'react'
import { Button } from "@/components/ui/button";

const CategoryDetailsAsideRight = () => {
  return (
    <aside className="col-span-1 py-2 flex flex-col gap-8">
      <div className="rounded border p-4 flex flex-col gap-4">
        <h3 className="uppercase font-bold text-xl">
          Free Quotes from local professionals
        </h3>
        <p className="text-sm opacity-70">
          Tell us about your project and get help from sponsored business
        </p>

        <div className="flex flex-col gap-4">
          <p className="py-2 px-1.5 border text-sm opacity-70">
            What do you need
          </p>
          <p className="py-2 px-1.5 border text-sm opacity-70">
            When do you need it?
          </p>
          <input
            type="text"
            placeholder="Enter ZIP Code"
            className="text-sm opacity-70 border outline-none py-2 px-1.5"
          />
        </div>
        <Button className="w-[75%]">Get Started</Button>
      </div>

      <div className='h-[250px] bg-gray-100 rounded'>

      </div>
    </aside>
  );
}

export default CategoryDetailsAsideRight
