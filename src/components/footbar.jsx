import React from "react";
import footerImage from "/assets/fbg.jpeg";
import {
  IconBrandFacebook,
  IconBrandFacebookFilled,
  IconBrandInstagramFilled,
  IconBrandLinkedinFilled,
  IconBrandWhatsappFilled,
} from "@tabler/icons-react";
import { Link } from "react-router-dom";

export default function Footbar() {
  return (
    <div
      className="w-full h-[120vh] lg:h-[93vh] bg-cover relative bg-center bg-no-repeat overflow-hidden p-6"
      style={{ backgroundImage: `url(${footerImage})` }}
    >
      <div className="flex flex-col lg:flex-row lg:justify-between h-auto gap-5 lg:gap-10 w-auto lg:w-310 mx-auto border-b border-[#f3f3f391] pb-10 lg:pb-10 pt-5">
        <div className="mr-10 lg:mr-0">
          <h2 className="text-2xl lg:text-3xl font-medium text-white">
            Experience the future of billing with Finanxer
          </h2>
        </div>
        <div className="items-center justify-start lg:justify-center flex gap-5">
          <Link to="/contact">
            <button className="bg-white text-[#197092] cursor-pointer px-4 py-2 text-base lg:px-3 lg:py-1 lg:text-lg font-semibold rounded-md">
              Contact Us
            </button>
          </Link>
         
        </div>
      </div>
      <div className="w-auto lg:w-310 h-auto lg:h-100 mx-auto border-b border-[#f3f3f391] py-5 relative grid grid-cols-1 lg:grid-cols-5 gap-3 lg:gap-4">
        <div className="lg:p-3 flex flex-col gap-3 lg:gap-6">
          <img className="w-45 lg:w-48 mb-3" src="/assets/logoandname.png" alt="" />
          <p className="text-white text-[15px] font-extralight mr-1 mb-2">
            Ai integrated platform automates billing, GST, reminders, and
            reports so you can focus on growing your business, not managing
            books
          </p>
          <Link to="/demo">
          <button className="bg-white cursor-pointer text-[#197092] font-semibold px-1 py-2 lg:px-4 lg:py-3 mr-32 lg:mr-10 text-base rounded-md">
            Request Demo
          </button>
          </Link>

        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 col-span-4 gap-3 lg:gap-4 mt-6 lg:mt-0">
          <div className="p-3 px-0 lg:px-10 flex flex-col gap-2 lg:gap-3 text-white">
            <h3 className="text-white font-semibold mb-2 lg:mb-3 text-base lg:text-lg ">
              Quick Links
            </h3>
            <a href="/" className="text-sm lg:text-base hover:underline">Home</a>
            <Link to="/about" className="text-sm lg:text-base hover:underline">About</Link>
            <Link to="/pricing" className="text-sm lg:text-base hover:underline">Pricing</Link>
            <Link to="/products" className="text-sm lg:text-base hover:underline">Products</Link>
            <Link to="/contact" className="text-sm lg:text-base hover:underline">Contact</Link>
          </div>
          <div className="p-3 px-0 lg:px-10 flex flex-col gap-2 lg:gap-3 text-white">
            <h3 className="text-white font-semibold mb-2 lg:mb-3 text-base lg:text-lg ">Products</h3>
            <Link to="/products" className="text-sm lg:text-base">Invoicing</Link>
            <Link to="/products" className="text-sm lg:text-base">Payments</Link>
            <Link to="/products" className="text-sm lg:text-base">Subscriptions</Link>
            <Link to="/products" className="text-sm lg:text-base">Analytics</Link>
          </div>
          <div className="p-3 px-0 lg:px-10 flex flex-col gap-2 lg:gap-3 text-white">
            <h3 className="text-white font-semibold mb-2 lg:mb-3 text-base lg:text-lg ">Support</h3>
            <Link to="/contact" className="text-sm lg:text-base">Help Center</Link>
            <Link to="/demo" className="text-sm lg:text-base">Request Demo</Link>
            <Link to="/contact" className="text-sm lg:text-base">Contact Support</Link>
          </div>
          <div className="p-3 px-0 lg:px-10 flex flex-col gap-2 lg:gap-3 text-white">
            <h3 className="text-white font-semibold mb-2 lg:mb-3 text-base lg:text-lg ">
              Follow us
            </h3>
           <Link to="https://www.instagram.com/finanxer.ai/" className="flex gap-3 text-sm lg:text-base">
              <IconBrandInstagramFilled />
              Instagram
            </Link>
            <Link to="https://www.facebook.com/share/1BbqxkbCFs/" className="flex gap-3 text-sm lg:text-base">
              <IconBrandFacebookFilled />
              Facebook
            </Link>
            <Link to="https://wa.me/919074917732" className="flex gap-3 text-sm lg:text-base">
              <IconBrandWhatsappFilled />
              Whatsapp
            </Link>
          </div>
        </div>
      </div>
      <p className="text-center p-3 lg:p-5 text-gray-50 text-xs lg:text-sm">
        © 2025 Cloudstackle solutions LLP. All rights reserved.
      </p>
      <img
        className="
      w-72
      lg:w-5xl 
      absolute 
      -bottom-2
      lg:-bottom-10
      left-1/2 
      -translate-x-1/2 
      z-10
      opacity-30
    "
        src="/assets/logoandname.png"
        alt="Your Company Logo"
      />{" "}
    </div>
  );
}
