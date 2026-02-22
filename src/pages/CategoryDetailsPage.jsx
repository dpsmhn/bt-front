import React from 'react'
import CategoryDetailsHeader from '../components/category-details/CategoryDetailsHeader';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Link } from 'react-router-dom';
import { MdKeyboardDoubleArrowRight } from 'react-icons/md';
import CategoryDetailsShow from '../components/category-details/CategoryDetailsShow';

const CategoryDetailsPage = () => {
  
  return (
    <div>
      <CategoryDetailsHeader />
      <div className="w-[75%] mx-auto">
        <div className="py-6 mt-8">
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
              <BreadcrumbSeparator>
                <MdKeyboardDoubleArrowRight />
              </BreadcrumbSeparator>
              <BreadcrumbItem>
                <Link to="/categories/flooring">
                  <p className="text-primary">Basement Renovation</p>
                </Link>
              </BreadcrumbItem>
              <BreadcrumbSeparator>
                <MdKeyboardDoubleArrowRight />
              </BreadcrumbSeparator>
              <BreadcrumbItem>
                <BreadcrumbPage>
                  <p className="font-semibold text-primary">
                    Urban Roots Build Co. Inc.
                  </p>
                </BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        <CategoryDetailsShow />
      </div>
    </div>
  );
}

export default CategoryDetailsPage