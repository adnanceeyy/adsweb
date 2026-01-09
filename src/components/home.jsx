import React from "react";
import { motion } from "framer-motion";
import backgroundImage from "/assets/bg.png";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="w-full min-h-[103vh] lg:min-h-[110vh] overflow-x-hidden">
      <div
        className="relative h-[95vh] lg:h-[120vh] w-full bg-cover bg-center bg-no-repeat flex flex-col items-center text-center px-6 sm:px-12"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className="absolute" />

        {/* Animated Hero Content */}
        <motion.div
          className="relative z-10 max-w-5xl w-full pt-28 lg:pt-40"
          initial={{ opacity: 0, y: 100 }} // Start 100px below and invisible
          animate={{ opacity: 1, y: 0 }} // Move to default position and fade in
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <motion.h1
            className="text-[#ffffffe4] text-4xl lg:text-[42px] font-medium lg:font-semibold drop-shadow-2xl mb-5 lg:mb-5"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            Scale With Confidence
          </motion.h1>

          <motion.p
            className="text-[#ffffffe4] text-sm lg:text-base mx-auto mb-8 lg:mb-10 opacity-95 leading-6 font-extralight"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          >
            AI integrated platform automates billing, GST, reminders, and
            reports
            <br className="hidden sm:inline" />
            so you can focus on growing your business, not managing books
          </motion.p>

          <motion.div
            className="flex flex-col lg:flex-row items-center gap-3 lg:gap-6 justify-center px- mx-8 lg:mx-0"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6, ease: "easeOut" }}
          >
            {/* Primary Button - Request Demo */}
            <Link
              to="demo"
              style={{ backgroundImage: "url('/assets/fbg.jpeg')" }}
              className="group relative inline-flex items-center justify-center overflow-hidden
              h-13 px-12 lg:px-4 rounded-xl font-semibold text-white text-sm lg:text-base
              shadow-lg transition-all duration-300 bg-cover bg-center
              hover:shadow-xl active:scale-95 w-auto lg:w-auto flex-1 lg:flex-none 
              border border-[#ffffffb9] p-3"
            >
              <span className="relative z-10">Request Demo</span>

              {/* Fast auto-shimmer every 1 second */}
              <div className="absolute inset-0 -translate-x-full bg-white/20 animate-shimmer-fast" />
            </Link>

            {/* Secondary Button - Contact Sales */}
            <Link
              to="contact"
              className="group inline-flex items-center justify-center 
               h-13 px-12 lg:px-4 rounded-xl border border-[#5faf4b] hover:border-white bg-[#fffffff5] 
               font-semibold text-[#5faf4b] text-sm lg:text-base transition-all duration-300 
               hover:bg-[#70ca59] hover:text-white hover:shadow-lg 
               active:scale-95 w-auto lg:w-auto flex-1 lg:flex-none p-3"
            >
              <span>Contact Sales</span>
            </Link>
          </motion.div>
        </motion.div>

        {/* Animated Iframe (Website Preview) */}
        <motion.iframe
          src="https://finanxerai.com/"
          className="w-[340px] h-[280px] 
           sm:w-[400px] sm:h-[270px] 
           md:w-[600px] md:h-[300px] 
           lg:w-[880px] lg:h-[500px] 
           absolute z-10 bottom-0 left-1/2 transform -translate-x-1/2 rounded-t-2xl"
          frameBorder="0"
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
        />

        <div className="absolute -bottom-10 w-[8000px] bg-white h-20 z-10 blur-lg"></div>
      </div>

      <div className="bg-white w-full h-[3vh] lg:h-[5vh] relative z-20 p-5 lg:p-10 text-[#00000087] text-[9px] lg:text-sm"></div>
    </div>
  );
}
