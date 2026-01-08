import React from "react";
import { motion } from "framer-motion";
import backgroundImage from "/assets/bg.png";

export default function Home() {
  return (
    <div className="w-full min-h-[100vh] overflow-x-hidden">
      <div
        className="relative h-[85vh] lg:h-[105vh] w-full bg-cover bg-center bg-no-repeat flex flex-col items-center text-center px-6 sm:px-12"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className="absolute inset-0 bg-black/20" /> {/* Light overlay for readability */}

        {/* Animated Hero Content - Reduced sizes */}
        <motion.div
          className="relative z-10 max-w-5xl w-full pt-24 lg:pt-32"
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <motion.h1
            className="text-[#ffffffe4] text-4xl sm:text-5xl lg:text-6xl font-medium lg:font-semibold drop-shadow-2xl mb-4 lg:mb-6"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            Scale With Confidence
          </motion.h1>

          <motion.p
            className="text-[#ffffffe4] text-sm sm:text-base lg:text-lg mx-auto mb-6 lg:mb-10 opacity-95 leading-6 font-extralight max-w-3xl"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          >
            AI integrated platform automates billing, GST, reminders, and reports
            <br className="hidden sm:inline" />
            {" "}so you can focus on growing your business, not managing books
          </motion.p>

          <motion.div
            className="flex flex-col lg:flex-row items-center gap-3 lg:gap-5 justify-center"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6, ease: "easeOut" }}
          >
            {/* Primary Button - Smaller */}
            <a
              href="demo"
              style={{ backgroundImage: "url('/assets/fbg.jpeg')" }}
              className="group relative inline-flex items-center justify-center overflow-hidden
              h-8 lg:h-12 px-4 lg:px-6 rounded-xl font-semibold text-white text-base lg:text-lg
              shadow-lg transition-all duration-300 bg-cover bg-center
              hover:shadow-xl active:scale-95 w-full lg:w-auto border border-[#ffffffb9]"
            >
              <span className="relative z-10">Request Demo</span>
              <div className="absolute inset-0 -translate-x-full bg-white/20 animate-[shimmer_1s_infinite]" />
            </a>

            {/* Secondary Button - Smaller */}
            <a
              href="contact"
              className="inline-flex items-center justify-center 
                 h-8 lg:h-12 px-4 lg:px-6 rounded-xl border border-[#5faf4b] hover:border-white bg-[#fffffff5] 
               font-semibold text-[#5faf4b] text-base lg:text-lg transition-all duration-300 
               hover:bg-[#70ca59] hover:text-white hover:shadow-lg 
               active:scale-95 w-full lg:w-auto"
            >
              <span>Contact Sales</span>
            </a>
          </motion.div>
        </motion.div>

        {/* Animated Iframe - Made smaller & better positioned */}
        <motion.iframe
          src="https://finanxerai.com/"
          className="w-[90%] max-w-5xl lg:max-w-6xl h-48 sm:h-56 md:h-64 lg:h-80 absolute z-10 bottom-4 lg:bottom-8 left-1/2 transform -translate-x-1/2 rounded-2xl shadow-2xl border-4 border-white/30"
          frameBorder="0"
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
          title="Finanxer Preview"
        />

        {/* Bottom white blur fade */}
        <div className="absolute -bottom-12 w-full bg-white h-24 blur-xl z-10"></div>
      </div>

      <div className="bg-white w-full h-[8vh] lg:h-[15vh] relative z-20"></div>
    </div>
  );
}