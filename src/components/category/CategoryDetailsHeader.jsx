import React, { useEffect, useRef, useState } from 'react'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { MdKeyboardDoubleArrowRight } from "react-icons/md";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CaretDown, CaretRight } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';


const CategoryDetailsHeader = () => {
  
  const triggerRef = useRef(null);
  const [contentWidth, setContentWidth] = useState("auto");

  useEffect(() => {
    if (triggerRef.current) {
     // console.log(triggerRef.current.offsetWidth)
      setContentWidth(`${triggerRef.current.offsetWidth}px`);
    }
  }, []);
  return (
    <div className="grid grid-cols-4 gap-5">
      <div className="py-3"></div>
      <div className="py-3 col-span-2">
        {/* Category Match (10) */}
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <Link to="/">
                <p className="text-primary">Home</p>
              </Link>
            </BreadcrumbItem>
            <BreadcrumbSeparator>
              <MdKeyboardDoubleArrowRight />
            </BreadcrumbSeparator>
            <BreadcrumbItem>
              <Link to="/categories">
                <p className="text-primary">Categories</p>
              </Link>
            </BreadcrumbItem>
            {/* <BreadcrumbSeparator>
              <MdKeyboardDoubleArrowRight />
            </BreadcrumbSeparator> */}
            <BreadcrumbItem>
              {/* <BreadcrumbPage>
                <p className="font-semibold text-primary">
                  Basement Renovation
                </p>
              </BreadcrumbPage> */}
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
      <div className="py-3 w-full">
        <DropdownMenu className="w-full">
          <DropdownMenuTrigger
            ref={triggerRef}
            className="outline-none w-full text-start"
          >
            <p className="bg-[#262626] flex items-center justify-between text-white py-2 w-full px-3 rounded-sm">
              Sort Order
              <CaretDown className="text-white" />
            </p>
          </DropdownMenuTrigger>
          <DropdownMenuContent style={{ width: contentWidth }}>
            <DropdownMenuItem>Average Customer Rating</DropdownMenuItem>
            <DropdownMenuItem>Star Score</DropdownMenuItem>
            <DropdownMenuItem>Recently Reviewed</DropdownMenuItem>
            <DropdownMenuItem>Best of HomeStars</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}

export default CategoryDetailsHeader
