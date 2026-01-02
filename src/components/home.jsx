import React from "react";
import { motion } from "framer-motion";
import backgroundImage from "../assets/bg.png";

export default function Home() {
  return (
    <div className="w-full min-h-[103vh] md:min-h-[120vh] overflow-x-hidden">
      <div
        className="relative h-[95vh] md:h-[120vh] w-full bg-cover bg-center bg-no-repeat flex flex-col items-center text-center px-6 sm:px-12"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className="absolute" />
        
        {/* Animated Hero Content */}
        <motion.div
          className="relative z-10 max-w-5xl w-full pt-30 md:pt-40"
          initial={{ opacity: 0, y: 100 }}        // Start 100px below and invisible
          animate={{ opacity: 1, y: 0 }}          // Move to default position and fade in
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <motion.h1
            className="text-[#ffffffe4] text-5xl md:text-6xl font-medium md:font-semibold drop-shadow-2xl mb-5 md:mb-8"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            Scale With Confidence
          </motion.h1>

          <motion.p
            className="text-[#ffffffe4] text-sm md:text-lg mx-auto mb-8 md:mb-12 opacity-95 leading-6 font-extralight"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          >
            AI integrated platform automates billing, GST, reminders, and reports
            <br className="hidden sm:inline" />
            so you can focus on growing your business, not managing books
          </motion.p>

          <motion.div
            className="flex flex-col md:flex-row items-center gap-3 md:gap-6 justify-center mx-8 md:mx-0"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6, ease: "easeOut" }}
          >
            {/* Primary Button - Request Demo */}
            <a
              href="#"
              className="group relative inline-flex items-center justify-center overflow-hidden 
               h-16 md:px-8 rounded-xl bg-[#56cb99] font-semibold text-white text-base md:text-lg
               shadow-lg transition-all duration-300 hover:bg-[#48b589] 
               hover:shadow-xl active:scale-95 w-full md:w-auto flex-1 md:flex-none border-2 border-[#ffffffb9] p-3"
            >
              <span className="relative z-10">Request Demo</span>
              <div
                className="absolute inset-0 -translate-x-full bg-white/20 
                 transition-transform duration-700 group-hover:translate-x-full"
              />
            </a>

            {/* Secondary Button - Contact Sales */}
            <a
              href="#"
              className="group inline-flex items-center justify-center 
               h-16 px-8 rounded-xl border-2 border-[#56cb99] hover:border-white bg-[#fffffff5] 
               font-semibold text-[#56cb99] text-base md:text-lg transition-all duration-300 
               hover:bg-[#56cb99] hover:text-white hover:shadow-lg 
               active:scale-95 w-full md:w-auto flex-1 md:flex-none p-3"
            >
              <span>Contact Sales</span>
            </a>
          </motion.div>
        </motion.div>

        {/* Animated Iframe (Website Preview) */}
        <motion.iframe
          src="https://finanxerai.com/"
          className="w-85 md:w-275 h-60 md:h-170 absolute z-10 bottom-0 left-1/2 transform -translate-x-1/2 rounded-2xl"
          frameBorder="0"
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
        />

        <div className="absolute -bottom-10 w-[8000px] bg-white h-20 z-10 blur-lg"></div>
      </div>

      <div className="bg-white w-full h-[3vh] md:h-[10vh] relative z-20 p-5 md:p-10 text-[#00000087] text-[9px] md:text-sm"></div>
    </div>
  );
}