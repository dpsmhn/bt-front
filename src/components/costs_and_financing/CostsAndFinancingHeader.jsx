import React from 'react'
import { PAGE_URLS }
 from '../../../constants';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from "../../components/ui/breadcrumb";
import { Link } from 'react-router-dom';
import { MdKeyboardDoubleArrowRight } from 'react-icons/md';
import { Button } from '../ui/button';
import { Send } from 'lucide-react';
import HeaderImage from '../../assets/costs_and_financing/costs_and_financing_header.png'

const CostsAndFinancingHeader = () => {
  return (
    <div className="bg-blue-100 pt-20">
      <div className="w-3/4 mx-auto pt-12">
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
              <Link to={PAGE_URLS.costs_and_financing}>
                <p className="text-primary">Free Business Listing</p>
              </Link>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="flex items-center gap-3">
          <div className="flex flex-col gap-7">
            <h2 className="uppercase font-bold text-5xl">
              List your business for free
            </h2>

            <div className="border border-black p-1 flex items-center gap-2 rounded-lg">
              <input
                type="text"
                placeholder="Enter Mobile No...."
                className="bg-transparent outline-none w-full px-2 text-sm"
              />
              <Button className="px-6">Start Now</Button>
            </div>

            <div className="mt-3">
              <ul
                className={`list-image-[url(../../assets/costs_and_financing/send_icon.png)] flex flex-col gap-6 text-[#303030]`}
              >
                <li className="text-2xl">
                  Get Discovered and Create Your Online Business
                </li>
                <li className="text-2xl">
                  Respond to Customer Reviews and Questions
                </li>
                <li className="text-2xl">
                  Showcase Your Product and Service Offerings{" "}
                </li>
              </ul>
            </div>
          </div>

          <img src={HeaderImage} alt="header image" className="w-[50%]" />
        </div>
      </div>
    </div>
  );
}

export default CostsAndFinancingHeader
