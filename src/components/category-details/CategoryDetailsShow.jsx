import { CaretRight, Chat, SealCheck, Star } from "@phosphor-icons/react";
import React, { useEffect, useState } from "react";
import {Button} from "../ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import VerifiedLicense from "../../assets/category-details/verified_license.png";
import MinorityOwned from "../../assets/category-details/minority_owned.png";
import { ArrowRight, Upload, UploadCloud, Verified } from "lucide-react";
import { CheckCircle } from "@phosphor-icons/react";
import { RiShareForwardLine } from "react-icons/ri";
import ReviewCard from "../common/ReviewCard";


const CategoryDetailsShow = () => {

 

  const servicesOffered = [
    {
      id: 1,
      title: "Electrical Services",
    },
    {
      id: 2,
      title: "Fences & Gates",
    },
    {
      id: 3,
      title: "Writing Repair",
    },
    {
      id: 4,
      title: "Outlet Repair",
    },
  ];

  const highlights = [
    {
      icon: MinorityOwned,
      text: "Minority-owned & operated",
    },
    {
      icon: MinorityOwned,
      text: "Locally Owned & Operated",
    },
    {
      icon: MinorityOwned,
      text: "Certified Professionals",
    },
    {
      icon: MinorityOwned,
      text: "Free estimates",
    },
    {
      icon: MinorityOwned,
      text: "Results guaranteed",
    },
    {
      icon: MinorityOwned,
      text: "Budget Friendly",
    },
  ];

  const projects = [
    {
      title: "Bathroom Remodels",
      photos: 3,
    },
    {
      title: "Kitchen remodels 2023",
      photos: 4,
    },
    {
      title: "Lighting Upgrades !",
      photos: 8,
    },
    {
      title: "Panel Upgrades",
      photos: 6,
    },
  ];
  return (
    <div className="py-4 mb-8">
      <div className="flex items-start justify-between gap-10">
        <div className="flex flex-col gap-8">
          <div className="flex items-start gap-5">
            <img
              src="https://picsum.photos/200"
              alt="placeholder"
              className="size-40 rounded-lg"
            />
            <div className="flex flex-col gap-3">
              <h1 className="text-6xl font-bold w-[300px] uppercase">
                Urban Roots Build Co. Inc
              </h1>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, index) => {
                    return (
                      <div key={index} className="p-0.5 bg-gray-200">
                        <Star
                          weight="fill"
                          className="text-yellow-500"
                          size={28}
                        />
                      </div>
                    );
                  })}
                </div>
                <p>97%</p>
                <p>35 reviews</p>
              </div>

              <p className="text-sm text-subtext mt-3">
                Claimed General Contractors, Electricians, Carpenters
              </p>
              <div className="flex items-center gap-4">
                <p className="text-primary">Closed</p>
                <p className="text-sm text-subtext">8:00 AM - 5:00 PM</p>
                <p className="px-6 text-subtext rounded bg-gray-100 py-1 text-sm">
                  See hours
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 mt-4">
            <Button>
              <Star size={20} />
              Write a Review
            </Button>
            <Button variant={"outline"}>
              <Star size={20} />
              (604) 306 0752
            </Button>
            <Button variant={"outline"}>
              <Star size={20} />
              Chat With Us
            </Button>
            <Button variant={"outline"}>
              <Star size={20} />
              Share
            </Button>
            <Button variant={"outline"} size={"icon"}>
              <Star size={20} />
            </Button>
          </div>

          <div className="mt-6">
            <h3 className="uppercase font-bold text-3xl">
              Update from this business
            </h3>

            <div className="flex items-center gap-4 mt-5">
              <div className="border rounded-md flex items-center gap-4">
                <img
                  src="https://picsum.photos/200"
                  alt="placeholder"
                  className="size-40 rounded-lg"
                />
                <div className="flex flex-col gap-2">
                  <h4 className="font-semibold uppercase text-2xl">
                    Ev Charging Station on budget
                  </h4>
                  <p className="text-sm text-subtext w-[90%]">
                    Did you want a home EV charging station but you dont know if
                    your home has enough power or space to handle one? Contact
                    us for a free consultation and we will walk you through the
                    simple steps of making your dreams a reality within budget!
                    Call +14154105177
                  </p>
                  <p className="text-primary">Call +14154105177</p>
                </div>
              </div>
            </div>
          </div>

          {/* Verified License */}
          <Card className="w-full mt-6 py-4">
            <CardContent className="py-0">
              <div className="flex items-center gap-4 justify-between">
                <div className="flex items-center gap-4">
                  <img
                    src={VerifiedLicense}
                    alt="verfied license"
                    className="size-16"
                  />
                  <div>
                    <h3 className="uppercase text-2xl font-bold">
                      Verified License
                    </h3>
                    <p className="text-subtext text-sm">
                      Builder talks confirmed a business or employee license.
                      See license information
                    </p>
                  </div>
                </div>
                <Button variant={"outline"}>See license information</Button>
              </div>
            </CardContent>
          </Card>

          {/* This is to show the photos */}
          <Card className="w-full mt-6">
            <CardHeader className="">
              <div className="flex justify-between items-center">
                <h3 className="text-3xl uppercase font-bold">Photos</h3>
                <p className="flex items-center gap-3">
                  See all 34 photos <ArrowRight size={16} />{" "}
                </p>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center overflow-hidden gap-4">
                {Array.from({ length: 7 }).map((_, index) => {
                  return (
                    <img
                      src="https://picsum.photos/200"
                      alt="image"
                      key={index}
                      className="size-32 rounded"
                    />
                  );
                })}
              </div>
            </CardContent>
            <CardFooter>
              <Button>
                <UploadCloud />
                Upload Photos
              </Button>
            </CardFooter>
          </Card>

          {/* This is to show services offered */}
          <div className="mt-6">
            <div className="flex items-center gap-2">
              <h3 className="uppercase text-3xl font-bold">Services Offered</h3>
              <p className="flex items-center gap-2">
                Verfied by Business{" "}
                <CheckCircle size={22} className="text-green-500" />
              </p>
            </div>

            <div className="flex items-start w-[400px] justify-between mt-6">
              <div className="flex flex-col gap-5">
                {servicesOffered.map((service, index) => {
                  return (
                    <div key={service?.id} className="flex items-center gap-2">
                      <CheckCircle size={22} className="text-green-500" />
                      <p>{service?.title}</p>
                    </div>
                  );
                })}
              </div>
              <div className="flex flex-col gap-5">
                {servicesOffered.map((service, index) => {
                  return (
                    <div key={service?.id} className="flex items-center gap-2">
                      <CheckCircle size={22} className="text-green-500" />
                      <p>{service?.title}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* This is to show highlights from business */}
          <Card className="w-full mt-6">
            <CardHeader>
              <h3 className="uppercase text-3xl font-bold">
                Highlights from the Business
              </h3>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-6">
                {highlights.map((highlight, index) => {
                  return (
                    <div className="flex flex-col items-center justify-center gap-2">
                      <img src={MinorityOwned} alt="icon" className="size-9" />
                      <p className="text-subtext text-xs text-center">
                        {highlight.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* This is to show portfolio from the business */}
          <Card className="w-full mt-6">
            <CardHeader>
              <h3 className="uppercase text-3xl font-bold">
                Portfolio from the Business
              </h3>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-5">
                {projects.map((project, index) => {
                  return (
                    <div className="flex flex-col gap-2" key={index}>
                      <img
                        src="https://picsum.photos/200"
                        alt="image"
                        className="rounded-sm"
                      />
                      <p>{project.title}</p>
                      <p className="text-xs text-subtext">
                        {project.photos} photos
                      </p>
                    </div>
                  );
                })}
              </div>
            </CardContent>
            <CardFooter>
              <Button>
                More Projects
                <CaretRight size={16} />
              </Button>
            </CardFooter>
          </Card>

          {/* This is to show the customer reviews */}
          <div className="flex flex-col gap-3 mt-6">
            <h3 className="uppercase text-3xl font-bold">
              Recommended Reviews
            </h3>

            <div className="divide-y">
              {
                Array.from({ length: 3 }).map((_, index) => {
                  return (
                    <ReviewCard key={index}/>
                  );
                })
              }
              
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <Card className="w-[300px]">
            <CardHeader>
              <CardTitle className="text-3xl font-bold uppercase">
                Request a Consultation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-subtext">Response Time</p>
                  <p className="text-green-700">20 minutes</p>
                </div>
                <div>
                  <p className="text-subtext">Response rate</p>
                  <p className="text-green-700">97%</p>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <div className="flex flex-col gap-2">
                <Button>Request a consultation</Button>
                <p className="text-sm text-subtext">
                  61 locals recently requested a consultation
                </p>
              </div>
            </CardFooter>
          </Card>

          <Card className="w-[300px]">
            <CardHeader>
              <CardTitle className="text-3xl font-bold uppercase">
                20% Off your next service
              </CardTitle>
            </CardHeader>
            <CardFooter className="w-full">
              <Button className="w-full">Get Offer</Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CategoryDetailsShow;
