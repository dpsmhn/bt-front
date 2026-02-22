import React, { useRef, useEffect, useState } from "react";
import logo from '../../assets/builder_talks_logo.png'
import hamburgerIcon from '../../assets/icons/hamburger.svg'
import searchIcon from '../../assets/icons/search_icon.svg'
import { LuSearch } from 'react-icons/lu'
import { Link } from 'react-router-dom'
import HamburgerDrawer from './HamburgerDrawer'
import { PAGE_URLS } from '../../../constants'

const Header = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  let login = 1;
  useEffect(() => {
    const token = localStorage.getItem('session');
    if(token) {
      setIsLoggedIn(true);
     // setlogin(false);
     //login = 0;
    }
    
  });
 
   const logout = async (values) => {
    localStorage.clear();

     location.href = "/login";
    return ;
     console.log(values);
     const url =
       "https://bt.kryptonfun.in/api/login/";
     const formData = new FormData();

     var id = ""; //document.getElementById("id").value;
     formData.append("email", values.email);
     formData.append("password", values.password);

     const config = {
       headers: {
         "content-type": "multipart/form-data",
         MyCustomHeader1: "1",
       },
     };
     axios.post(url, formData, config).then((response) => {
       //location.reload();
       //return false;
       if (response.data.status == 0) toast.error(response.data.message);
       else {
         localStorage.setItem("session", response.data.session);
         toast.success(response.data.message);
         location.href = "/dashboards";
       }
     });
   };

  return (
    <div className="w-full fixed top-3 z-50 px-5 lg:px-0">
      <div className="w-full lg:w-4/5 mx-auto bg-white shadow-md p-3 rounded-lg flex items-center justify-between">
        <Link to={"/"}>
          <img src={logo} className="w-36" />
        </Link>
        <ul className="items-center gap-6 hidden lg:flex">
          <li className="hover:text-primary hover:underline">
            <Link to="/categories">Browse Categories</Link>
          </li>
          <li className="hover:text-primary hover:underline">
            <Link to={PAGE_URLS.blogs}>Blog</Link>
          </li>
          {/* <li>Write a Review</li> */}
          <li className="hover:text-primary hover:underline">
            <Link to={PAGE_URLS.costs_and_financing}>Costs & Financing</Link>
          </li>
        </ul>
        {!isLoggedIn && (
          <div className="items-center gap-3 hidden lg:flex">
            <button className=" px-7 py-1.5 border rounded border-black">
              <Link to="/login">Log In</Link>
            </button>
            <button className="bg-primary border px-7 py-1.5 rounded text-white border-primary">
              <Link to={"/create-profile"}>Sign Up</Link>
            </button>
          </div>
        )}
        {isLoggedIn && (
          <div className="items-center gap-3 hidden lg:flex">
            <button className="bg-primary border px-7 py-1.5 rounded text-white border-primary">
              <Link to="/dashboards">Dashboard</Link>
            </button>
            <button
              onClick={() => logout()}
              className=" px-7 py-1.5 border rounded border-black"
            >
              Log Out
            </button>
          </div>
        )}

        <div className="flex items-center gap-5 lg:hidden">
          <button className="">
            <LuSearch className="size-6" />
          </button>
          <button className="" onClick={() => setIsDrawerOpen(true)}>
            <img src={hamburgerIcon} alt="hamburger" className="size-7" />
          </button>
        </div>
      </div>

      {isDrawerOpen && (
        <HamburgerDrawer isOpen={isDrawerOpen} setIsOpen={setIsDrawerOpen} />
      )}
    </div>
  );
}


export default Header
