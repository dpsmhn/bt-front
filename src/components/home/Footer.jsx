import React from 'react'
import footerBgImage from "../../assets/second_feature_bg.jpeg";
import logo from "../../assets/builder_talks_logo.png";
import instagramIcon from "../../assets/icons/instagram_icon.svg";
import facebookIcon from "../../assets/icons/facebook_icon.svg";
import twitterIcon from "../../assets/icons/twitter_icon.svg";
import linkedinIcon from "../../assets/icons/linkedin_icon.svg";
import youtubeIcon from "../../assets/icons/youtube_icon.svg";
import footerBg from '../../assets/footer_bg.png'

const Footer = () => {
  let currentYear = new Date().getFullYear();
 
  return (
    <div
      className=""
      style={{
        backgroundImage: `url(${footerBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="py-16 w-4/5 mx-auto flex items-start flex-col lg:flex-row gap-16">
        <div className="flex flex-col gap-8">
          <img src={logo} alt="logo" className="w-44" />
          <div className="flex items-center gap-5">
            <img src={instagramIcon} alt="instagram" className="size-7" />
            <img src={facebookIcon} alt="instagram" className="size-7" />
            <img src={twitterIcon} alt="instagram" className="size-7" />
            <img src={youtubeIcon} alt="instagram" className="size-7" />
            <img src={linkedinIcon} alt="instagram" className="size-7" />
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 flex-grow">
          <div className="flex flex-col gap-5">
            <h4 className="font-semibold text-2xl">Builder talks</h4>
            <div className="flex flex-col gap-3 text-sm">
              <a
                href="#"
                className="opacity-70 hover:opacity-100 hover:text-blue-600 hover:underline"
              >
                Browse Categories
              </a>
              <a
                href="#"
                className="opacity-70 hover:opacity-100 hover:text-blue-600 hover:underline"
              >
                Browse Tasks
              </a>
              <a
                href="#"
                className="opacity-70 hover:opacity-100 hover:text-blue-600 hover:underline"
              >
                Write A Review
              </a>
              <a
                href="#"
                className="opacity-70 hover:opacity-100 hover:text-blue-600 hover:underline"
              >
                Blog
              </a>
              <a
                href="#"
                className="opacity-70 hover:opacity-100 hover:text-blue-600 hover:underline"
              >
                Star Reviewers
              </a>
              <a
                href="#"
                className="opacity-70 hover:opacity-100 hover:text-blue-600 hover:underline"
              >
                FAQ
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <h4 className="font-semibold text-2xl invisible">Builder talks</h4>
            <div className="flex flex-col gap-3 text-sm">
              <a
                href="#"
                className="opacity-70 hover:opacity-100 hover:text-blue-600 hover:underline"
              >
                Review Guidelines
              </a>
              <a
                href="#"
                className="opacity-70 hover:opacity-100 hover:text-blue-600 hover:underline"
              >
                Trust
              </a>
              <a
                href="#"
                className="opacity-70 hover:opacity-100 hover:text-blue-600 hover:underline"
              >
                New! Financing
              </a>
              <a
                href="#"
                className="opacity-70 hover:opacity-100 hover:text-blue-600 hover:underline"
              >
                Reno Report
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <h4 className="font-semibold text-2xl">Home Professionals</h4>
            <div className="flex flex-col gap-3 text-sm">
              <a
                href="#"
                className="opacity-70 hover:opacity-100 hover:text-blue-600 hover:underline"
              >
                Join Builder talks
              </a>
              <a
                href="#"
                className="opacity-70 hover:opacity-100 hover:text-blue-600 hover:underline"
              >
                Brand Builder
              </a>
              <a
                href="#"
                className="opacity-70 hover:opacity-100 hover:text-blue-600 hover:underline"
              >
                Building Trust
              </a>
              <a
                href="#"
                className="opacity-70 hover:opacity-100 hover:text-blue-600 hover:underline"
              >
                Mobile App
              </a>
              <a
                href="#"
                className="opacity-70 hover:opacity-100 hover:text-blue-600 hover:underline"
              >
                Home Professional Terms
              </a>
              <a
                href="#"
                className="opacity-70 hover:opacity-100 hover:text-blue-600 hover:underline"
              >
                Pro Center
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <h4 className="font-semibold text-2xl">Home Professionals</h4>
            <div className="flex flex-col gap-3 text-sm">
              <a
                href="#"
                className="opacity-70 hover:opacity-100 hover:text-blue-600 hover:underline"
              >
                About
              </a>
              <a
                href="#"
                className="opacity-70 hover:opacity-100 hover:text-blue-600 hover:underline"
              >
                Our Team
              </a>
              <a
                href="#"
                className="opacity-70 hover:opacity-100 hover:text-blue-600 hover:underline"
              >
                Press & Announcements
              </a>
              <a
                href="#"
                className="opacity-70 hover:opacity-100 hover:text-blue-600 hover:underline"
              >
                Careers at Builder talks
              </a>
              <a
                href="#"
                className="opacity-70 hover:opacity-100 hover:text-blue-600 hover:underline"
              >
                Contact Us
              </a>
              <a
                href="#"
                className="opacity-70 hover:opacity-100 hover:text-blue-600 hover:underline"
              >
                Terms of Use
              </a>
              <a
                href="#"
                className="opacity-70 hover:opacity-100 hover:text-blue-600 hover:underline"
              >
                Privacy
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center py-5 border-t border-black mx-6">
        <p className="text-sm opacity-70">&#169; Copyright {currentYear}</p>
      </div>
    </div>
  );
}

export default Footer
