import React from 'react'
import { Button } from '../../ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '../../ui/card';
import { Separator } from '../../ui/separator';

const ExposureSection = () => {
    const listingGridItems = [
      {
        id: 1,
        value: "00",
        color : "bg-blue-800"
      },
      {
        id: 2,
        value: "00",
        color: "bg-yellow-500",
      },
      {
        id: 3,
        value: "00",
        color : "bg-blue-500",
      },
      {
        id: 4,
        value: "00",
        color : "bg-primary"
      },
    ];
  return (
    <div className="">
      {/* header */}
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-3">
          <h3 className="text-3xl font-semibold uppercase">
            Exposure through builder talks
          </h3>
          <p className="opacity-70 text-sm">
            Have a look at how many project-ready homeowners are landing on your
            Builder talks profile.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button className="bg-black hover:bg-[rgba(0,0,0,.9)]">
            Year to Date
          </Button>
          <Button variant={"outline"}>Month to Date</Button>
        </div>
      </div>

      {/* listing card */}
      <Card className="mt-6">
        <CardHeader className="opacity-70 font-semibold">
          Your Listing Page
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 gap-8">
            {listingGridItems.map((item) => {
              return (
                <div
                  key={item.id}
                  className={`${item.color} rounded-lg px-6 py-3`}
                >
                  <p className="text-3xl font-bold text-white">{item.value}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-6">
            <p className="opacity-70 font-semibold">Traffic Source</p>
            <ul className="list-disc mx-8 mt-1.5 opacity-70 text-sm">
              <li>Builder talks search (0)</li>
              <li>Builder talks direct (0)</li>
              <li>Google Search (0)</li>
              <li>Other (0)</li>
            </ul>
          </div>
        </CardContent>
        <div className='px-4'>
          <Separator />
        </div>
        <CardFooter className="flex items-center gap-4 mt-4">
          <Button>Unlock with Upgraded Account</Button>
          <p className="opacity-70 text-sm">
            Don’t miss out on the opportunity of getting more eyes of your
            business by unlocking advertisement solutions with Builder talks.
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}

export default ExposureSection
