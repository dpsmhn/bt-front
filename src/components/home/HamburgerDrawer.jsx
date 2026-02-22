import React from 'react'
import { LuCross, LuX } from 'react-icons/lu';
import { Link } from 'react-router-dom'

const HamburgerDrawer = ({isOpen,setIsOpen}) => {
  return (
    <div className="bg-[rgba(0,0,0,.25)] z-[100] overflow-hidden fixed inset-0 w-screen h-[100dvh] flex justify-center items-center backdrop-blur-2xl">
      <div className="text-white text-4xl flex flex-col gap-4 items-center justify-center">
        <h3>
          <Link
            to={"/"}
            className="hover:text-primary hover:underline"
            onClick={() => setIsOpen(false)}
          >
            Home
          </Link>
        </h3>
        <h3>
          <Link
            to={"/categories"}
            className="hover:text-primary hover:underline"
            onClick={() => setIsOpen(false)}
          >
            Browse Categories
          </Link>
        </h3>
        <h3>Blog</h3>
        <h3>Write a Review</h3>
        <h3>Costs & Financing</h3>
      </div>

      <button
        className="absolute top-5 right-10"
        onClick={() => setIsOpen(false)}
      >
        <LuX className="text-white text-3xl hover:text-primary" />
      </button>
    </div>
  );
}

export default HamburgerDrawer
