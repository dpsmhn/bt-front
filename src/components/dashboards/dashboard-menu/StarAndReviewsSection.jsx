import { Star } from '@phosphor-icons/react';
import React from 'react'
import { Progress } from '../../ui/progress';
import { Card, CardContent, CardFooter, CardHeader } from '../../ui/card';

const StarAndReviewsSection = () => {
    const starsItems = [
      {
        id: 1,
        name: "Average Rating",
        progress: 20,
      },
      {
        id: 2,
        name: "Review Recency",
        progress: 25,
      },
      {
        id: 3,
        name: "Reputation",
        progress: 20,
      },
      {
        id: 4,
        name: "Responsiveness",
        progress: 15,
      },
    ];
  return (
    <div className="grid grid-cols-2 gap-8">
      {/* stars section */}
      <div className="flex flex-col gap-6">
        <h3 className="text-3xl font-bold uppercase">Star Score</h3>
        <p className="text-sm opacity-70">
          Star Score uses a complex algorithm which considers a company's review
          ratings, responsiveness, reputation, and regency. Learn more
        </p>

        <div className="flex items-center gap-2">
          <Star className="text-yellow-500 size-8" weight="fill" />
          <span className="text-2xl font-bold">0 %</span>
        </div>

        <div className="flex flex-col gap-1.5">
          {starsItems.map((item) => {
            return (
              <div
                key={item.id}
                className="grid grid-cols-4 items-center gap-6"
              >
                <span className="text-nowrap">{item.name}</span>
                <Progress
                  value={item.progress}
                  className="bg-gray-200 col-span-3 h-[5px]"
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* reviews section */}
      <Card className="bg-[#FBFBFB] border-blue-400">
        <CardHeader className="text-3xl font-bold uppercase">
          <h3>Reviews</h3>
        </CardHeader>
        <CardContent className="">
          <div className="grid grid-cols-2 grid-rows-2 gap-4">
            {Array.from({ length: 4 }).map((_, index) => {
              return (
                <div key={index} className="bg-white p-4 rounded-lg flex items-center gap-5">
                  <Star className="text-primary" size={26} />
                  <p className="text-sm opacity-70">Review Avg. Rating</p>
                </div>
              );
            })}
          </div>

          <p className="mt-6 text-center font-semibold text-sm">Reviews Published by Month</p>
        </CardContent>

        <CardFooter className="text-sm flex flex-col items-center justify-center">
          <p>Nothing here yet!</p>
          <p className="text-primary">Request some reviews</p>
        </CardFooter>
      </Card>
    </div>
  );
}

export default StarAndReviewsSection
