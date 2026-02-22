import React, { useState, useEffect, useRef } from "react";
import searchIcon from "../assets/icons/search_icon.svg";
import { Link, useNavigate } from "react-router-dom";
import categories from "../data/categories";
import { toast } from "sonner";

const HeroSearch = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const containerRef = useRef(null);
  const [selectedCategory, setSelectedCategory] = useState({
    category_id: "",
    category_name: "",
  });

  const filteredCategories = categories.filter((category) =>
    category.category_name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setIsFocused(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    setSearchTerm(category.category_name);
    setIsFocused(false);
  };

  const handleSearch = () => {
    if(!selectedCategory.category_id) {
      toast.error('Please select a category')
      return
    }

    if(!postalCode){
      toast.error('Please enter a postal code')
      return
    }

    navigate(`/search?category_id=${selectedCategory.category_id}&category_name=${encodeURIComponent(selectedCategory.category_name)}&postalCode=${postalCode}`);
  }

  return (
    <div className="flex flex-col gap-3 relative" ref={containerRef}>
      <div className="relative flex flex-col items-center gap-4 mt-4 lg:flex-row lg:gap-0 lg:divide-x">
        <div className="bg-white rounded-md lg:rounded-l-md lg:rounded-r-none w-full">
          <input
            type="text"
            placeholder="What service do you need?.."
            className="bg-transparent outline-none px-3 py-4 lg:w-[300px] bg-white rounded-lg lg:rounded-l-md"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onFocus={() => setIsFocused(true)}
          />
        </div>
        <div className="bg-white rounded-md flex items-center lg:rounded-l-none">
          <input
            type="text"
            placeholder="Postal Code.."
            className="bg-transparent outline-none px-3 py-4 lg:w-[300px] bg-white rounded-md"
            value={postalCode}
            onChange={(e) => setPostalCode(e.target.value)}
          />
          {/* <Link to={"/search"}>
            <button className="bg-primary h-full px-3.5 rounded-md lg:py-3 lg:mr-1">
              <img src={searchIcon} alt="search icon" className="" />
            </button>
          </Link> */}
          <button className="bg-primary h-full px-3.5 rounded-md lg:py-3 lg:mr-1" onClick={handleSearch}>
            <img src={searchIcon} alt="search icon" className="" />
          </button>
        </div>
      </div>
      {isFocused && (
        <div className="absolute top-full mt-2 rounded py-3 bg-white border shadow-md w-full lg:w-[660px]">
          <p className="font-semibold text-sm px-3">Categories</p>
          <div className="divide-y mt-3 flex flex-col">
            {filteredCategories.length > 0 ? (
              filteredCategories.map((category) => (
                <div
                  key={category.category_id}
                  className="p-3 hover:bg-orange-100 cursor-pointer"
                  onClick={() => handleCategoryClick(category)}
                >
                  {category.category_name}
                </div>
              ))
            ) : (
              <p className="py-3 text-center italic opacity-70 text-sm">
                No services found.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default HeroSearch;
