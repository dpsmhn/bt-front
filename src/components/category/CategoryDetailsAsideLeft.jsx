import React from 'react'
import CategoryFilterChip from './CategoryFilterChip'
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const CategoryDetailsAsideLeft = () => {

    const categoryFilterOptions = [
        {
            id: 1,
            name: 'Guaranteed'
        },
        {
            id: 2,
            name: 'Open now'
        },
        {
            id: 3,
            name: 'Fast Responding'
        },
        {
            id: 4,
            name: 'Request a Quote'
        },
        {
            id: 5,
            name: 'Virtual Consultations'
        },
    ]

  return (
    <aside className="py-3 flex flex-col gap-12 items-start">
      {/* This div is to show filters on left side */}
      <div className="w-full">
        <h4 className="uppercase font-bold text-lg">Filters</h4>
        <div className="mt-2 flex flex-col gap-1.5">
          {categoryFilterOptions.map((option) => {
            return <CategoryFilterChip key={option.id} name={option.name} />;
          })}
        </div>
      </div>

      {/* This div is to show job types radio buttons */}
      <div className="flex flex-col gap-2 items-start">
        <h4 className="uppercase font-bold text-lg">Job</h4>
        <RadioGroup defaultValue="option-one">
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="option-one" id="option-one" />
            <Label htmlFor="option-one">
              Additions to an existing structure
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="option-two" id="option-two" />
            <Label htmlFor="option-two">Construction design services</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="option-two" id="option-two" />
            <Label htmlFor="option-two">New structure construction</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="option-two" id="option-two" />
            <Label htmlFor="option-two">Remodelling</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="option-two" id="option-two" />
            <Label htmlFor="option-two">Structural repair</Label>
          </div>
        </RadioGroup>
      </div>

      {/* This is to show the property types */}
      <div className="flex flex-col gap-2 items-start">
        <h4 className="uppercase font-bold text-lg">Property Type</h4>
        <RadioGroup defaultValue="option-one">
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="option-one" id="option-one" />
            <Label htmlFor="option-one">Residential</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="option-two" id="option-two" />
            <Label htmlFor="option-two">Business</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="option-two" id="option-two" />
            <Label htmlFor="option-two">Vehicle</Label>
          </div>
        </RadioGroup>
      </div>

      {/* This is to show speacial services */}
      <div className="flex flex-col gap-2 items-start">
        <h4 className="uppercase font-bold text-lg">Special Services</h4>
        <RadioGroup defaultValue="option-one">
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="option-one" id="option-one" />
            <Label htmlFor="option-one">Carpet cleaning</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="option-two" id="option-two" />
            <Label htmlFor="option-two">Oven cleaning</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="option-two" id="option-two" />
            <Label htmlFor="option-two">Pet odor treatment</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="option-two" id="option-two" />
            <Label htmlFor="option-two">Refrigerator cleaning</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="option-two" id="option-two" />
            <Label htmlFor="option-two">Rug cleaning</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="option-two" id="option-two" />
            <Label htmlFor="option-two">Tile and grout cleaning</Label>
          </div>
          <div className="space-x-2 flex items-center">
            <RadioGroupItem
              value="option-two"
              id="option-two"
              className="invisible"
            />
            <p className="underline text-sm opacity-70 cursor-pointer">
              See all
            </p>
          </div>
        </RadioGroup>
      </div>

      <div className="flex flex-col gap-2 items-start">
        <h4 className="uppercase font-bold text-lg">Hvac System</h4>
        <RadioGroup defaultValue="option-one">
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="option-one" id="option-one" />
            <Label htmlFor="option-one">Carpet cleaning</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="option-two" id="option-two" />
            <Label htmlFor="option-two">Oven cleaning</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="option-two" id="option-two" />
            <Label htmlFor="option-two">Pet odor treatment</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="option-two" id="option-two" />
            <Label htmlFor="option-two">Refrigerator cleaning</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="option-two" id="option-two" />
            <Label htmlFor="option-two">Rug cleaning</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="option-two" id="option-two" />
            <Label htmlFor="option-two">Tile and grout cleaning</Label>
          </div>
          <div className="space-x-2 flex items-center">
            <RadioGroupItem
              value="option-two"
              id="option-two"
              className="invisible"
            />
            <p className="underline text-sm opacity-70 cursor-pointer">
              See all
            </p>
          </div>
        </RadioGroup>
      </div>
    </aside>
  );
}

export default CategoryDetailsAsideLeft
