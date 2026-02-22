import React, { useRef, useEffect, useState } from "react";
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbSeparator } from '../components/ui/breadcrumb';
import { MdKeyboardDoubleArrowRight } from 'react-icons/md';
import { PAGE_URLS } from '../../constants';
import { Link } from 'react-router-dom';
import MayAlsoLikeSection from '../components/blog/MayAlsoLikeSection';

const BlogDetailsPage = () => {
  const [blogs, setCategories] = useState([]);
          const [loading, setLoading] = useState(false);
      const url = location.pathname.split("/");
//alert(url[2])
        useEffect(() => {
          setLoading(true);
          fetch("https://bt.kryptonfun.in/api/blogs/blog/"+url[2])
            .then((response) => response.json())
            .then((json) => setCategories(json))
            .finally(() => {
              setLoading(false);
            });
        }, []);
        console.log(blogs.name)
  return (
    <div className="mt-20 pt-16">
      <div className="w-[60%] mx-auto">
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
              <Link to={PAGE_URLS.blogs}>
                <p className="text-primary">Blog</p>
              </Link>
            </BreadcrumbItem>
            <BreadcrumbSeparator>
              <MdKeyboardDoubleArrowRight />
            </BreadcrumbSeparator>
            <BreadcrumbItem>
              <Link to={PAGE_URLS.blogs}>
                <p className="text-primary">{blogs.name}</p>
              </Link>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="flex flex-col gap-1 mt-8">
          <span className="opacity-70 text-sm">Featured</span>
          <span className="opacity-70 text-sm">{blogs.created_at}</span>
          <h1 className="text-5xl font-bold">{blogs.name}</h1>
        </div>
        <div className="mt-4">
          <img
            src={blogs.image}
            alt="blog image 1"
            className="h-[450px] w-full object-cover"
          />

          <div className="mt-4 opacity-70 text-justify flex flex-col gap-4">
            <p className="">{blogs.description}</p>
          </div>
        </div>

        {/* also like section */}
        {/* <MayAlsoLikeSection /> */}
      </div>
    </div>
  );
}

export default BlogDetailsPage
