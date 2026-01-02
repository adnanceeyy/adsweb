import React from "react";
import footerImage from "../assets/fbg.jpeg";
import {
  IconBrandInstagramFilled,
  IconBrandLinkedinFilled,
  IconBrandWhatsappFilled,
} from "@tabler/icons-react";

export default function Footbar() {
  return (
    <div
      className="w-full h-[120vh] md:h-[93vh] bg-cover relative bg-center bg-no-repeat overflow-hidden p-6"
      style={{ backgroundImage: `url(${footerImage})` }}
    >
      <div className="flex flex-col md:flex-row md:justify-between h-auto gap-5 md:gap-10 w-auto md:w-310 mx-auto border-b border-[#f3f3f391] pb-10 md:pb-20 pt-5">
        <div className="mr-10 md:mr-0">
          <h2 className="text-2xl md:text-4xl font-medium text-white">
            Experience the future of billing with Finanxer
          </h2>
        </div>
        <div className="items-center justify-start md:justify-center flex gap-5">
          <button className="bg-white text-[#197092] px-4 py-2 text-base md:px-6 md:py-3 md:text-lg font-semibold rounded-md">
            Contact Us
          </button>
        </div>
      </div>
      <div className="w-auto md:w-310 h-auto md:h-105 mx-auto border-b border-[#f3f3f391] py-5 relative grid grid-cols-1 md:grid-cols-5 gap-3 md:gap-4">
        <div className="md:p-3 flex flex-col gap-3 md:gap-6">
          <img className="w-45 md:w-48 mb-3" src="src/assets/logoandname.png" alt="" />
          <p className="text-white text-[15px] font-extralight mr-1 mb-2">
            Ai integrated platform automates billing, GST, reminders, and
            reports so you can focus on growing your business, not managing
            books
          </p>
          <button className="bg-white text-[#197092] font-semibold px-1 py-2 md:px-4 md:py-3 mr-32 md:mr-10 text-base rounded-md">
            Request Demo
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 col-span-4 gap-3 md:gap-4 mt-6 md:mt-0">
          <div className="p-3 px-0 md:px-10 flex flex-col gap-2 md:gap-3 text-white">
            <h3 className="text-white font-semibold mb-2 md:mb-3 text-base md:text-lg ">
              Quick Links
            </h3>
            <p className="text-sm md:text-base">Home</p>
            <p className="text-sm md:text-base">About</p>
            <p className="text-sm md:text-base">Pricing</p>
            <p className="text-sm md:text-base">Products</p>
            <p className="text-sm md:text-base">Contact</p>
          </div>
          <div className="p-3 px-0 md:px-10 flex flex-col gap-2 md:gap-3 text-white">
            <h3 className="text-white font-semibold mb-2 md:mb-3 text-base md:text-lg ">Products</h3>
            <p className="text-sm md:text-base">Invoicing</p>
            <p className="text-sm md:text-base">Payments</p>
            <p className="text-sm md:text-base">Subscriptions</p>
            <p className="text-sm md:text-base">Analytics</p>
          </div>
          <div className="p-3 px-0 md:px-10 flex flex-col gap-2 md:gap-3 text-white">
            <h3 className="text-white font-semibold mb-2 md:mb-3 text-base md:text-lg ">Support</h3>
            <p className="text-sm md:text-base">Help Center</p>
            <p className="text-sm md:text-base">Request Demo</p>
            <p className="text-sm md:text-base">Contact Support</p>
          </div>
          <div className="p-3 px-0 md:px-10 flex flex-col gap-2 md:gap-3 text-white">
            <h3 className="text-white font-semibold mb-2 md:mb-3 text-base md:text-lg ">
              Follow us
            </h3>
            <p className="flex gap-3 text-sm md:text-base">
              <IconBrandInstagramFilled />
              Instagram
            </p>
            <p className="flex gap-3 text-sm md:text-base">
              <IconBrandLinkedinFilled />
              Linkedin
            </p>
            <p className="flex gap-3 text-sm md:text-base">
              <IconBrandWhatsappFilled />
              Whatsapp
            </p>
          </div>
        </div>
      </div>
      <p className="text-center p-3 md:p-5 text-gray-50 text-xs md:text-sm">
        © 2025 Cloudstackle solutions LLP. All rights reserved.
      </p>
      <img
        className="
      w-72
      md:w-5xl 
      absolute 
      -bottom-2
      md:-bottom-10
      left-1/2 
      -translate-x-1/2 
      z-10
      opacity-30
    "
        src="src/assets/logoandname.png"
        alt="Your Company Logo"
      />{" "}
    </div>
  );
}
