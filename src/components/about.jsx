import {
  IconCloud,
  IconCreditCard,
  IconDeviceMobile,
  IconDeviceMobileFilled,
  IconUsers,
  IconWorld,
} from "@tabler/icons-react";
import React from "react";
import { motion } from "framer-motion";

const datas = [
  {
    title: "POS Facility",
    desc: "Integrated Point of Sale",
    icon: <IconCreditCard size={45} stroke={1} className="text-white" />,
  },
  {
    title: "Multi-Device",
    desc: "APK & Desktop",
    icon: <IconCloud size={45} stroke={1} className="text-white" />,
  },
  {
    title: "Multi Language",
    desc: "Supports Multiple Languages",
    icon: <IconWorld size={45} stroke={1} className="text-white" />,
  },
  {
    title: "Multi User Access",
    desc: "Access by Multiple Users",
    icon: <IconUsers size={45} stroke={1} className="text-white" />,
  },
  {
    title: "iOS App",
    desc: "Mobile Application",
    icon: <IconDeviceMobile size={45} stroke={1} className="text-white" />,
  },
  {
    title: "Android",
    desc: "Mobile Application",
    icon: <IconDeviceMobileFilled size={45} stroke={1} className="text-white" />,
  },
];
 
export default function About() {
  return (
    <div className="w-full h-auto p-5 lg:pb-10 bg-white overflow-x-hidden">
      {/* Header Section with Animation */}
      <motion.div
        className="py-1 px-4 bg-white"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h2 className="text-3xl lg:text-5xl font-bold text-center mb-1 lg:mb-4 bg-gradient-to-r from-emerald-500 to-emerald-600 bg-clip-text text-transparent">
          <span className="text-[#0e527f]">About</span> Finaxer.ai
        </h2>
        <p className="text-center text-[#0b4266] text-xs lg:text-base leading-relaxed max-w-4xl mx-auto md:px-20">
          Finaxer is designed to transform complex accounting into a simple,
          manageable process. Get accurate financial data, effortlessly handle
          GST, and gain a clear picture of your cash flow — all in one place.
        </p>
      </motion.div>

      {/* Feature Cards Grid with Staggered Animation */}
      <div className="place-self-center w-auto grid grid-cols-1 lg:grid-cols-3 px-2 lg:px-4 lg:gap-5 py-8 lg:py-16 bg-white">
        {datas.map((data, index) => (
          <motion.div
            key={index}
            className="w-75 p-3 py-3 rounded-lg lg:w-76 bg-white border border-[#7fd46a] transition duration-300 flex gap-4 mx-auto mb-6 lg:mb-0 items-center"
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
              duration: 0.7,
              delay: index * 0.15, // Stagger effect
              ease: "easeOut",
            }}
          >
            <i className="bg-[#7fd46a] p-2 rounded-full text-white">
              {data.icon}
            </i>

            <div className="flex flex-col items-center justify-center">
              <p className="text-lg lg:text-xl text-center font-bold line-clamp-1 text-[#0e527f] whitespace-nowrap">
                {data.title}
              </p>
              <p className="text-sm text-center lg:text-sm text-[#0e527f] line-clamp-1">
                {data.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}