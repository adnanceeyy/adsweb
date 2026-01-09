import React, { useEffect } from "react";
import { motion } from "framer-motion";
import CoreProducts from "../components/coreProducts";
import {
  IconBolt,
  IconDeviceMobile,
  IconShield,
  IconWorld,
} from "@tabler/icons-react";
import Footbar from "../components/footbar";

export default function Products() {

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  return (
    <div className="bg-white w-full h-auto pt-8 font-montserrat lg:pt-10">
      {/* Hero Section */}
      <section
        className="bg-gradient-to-br from-emerald-50 to-emerald-30 py-12 lg:py-22 px-6"
      >
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl lg:text-5xl font-extrabold text-gray-900 mb-2 lg:mb-6">
            Complete <span className="bg-gradient-to-r from-emerald-500 to-emerald-600 bg-clip-text text-transparent">Billing</span> Suite
          </h1>
          <p className="text-sm lg:text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need to manage your billing, payments, and customer
            relationships in one powerful platform.
          </p>
        </div>
      </section>

      {/* Our Core Products Section */}
      <div className="w-full h-auto py-10 lg:py-20 px-1 lg:px-5">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-10"
        >
          <h1 className="text-center text-3xl lg:text-5xl font-bold text-gray-900 mb-1 lg:mb-3">
            Our Core Products
          </h1>
          <p className="text-center text-sm lg:text-lg text-gray-600 max-w-3xl mx-auto">
            Discover the essential tools to power your business growth. Each
            product is designed for simplicity, automation, and insight.
          </p>
        </motion.div>

        {/* CoreProducts component - keeps its own GSAP animations */}
        <CoreProducts />
      </div>

      {/* Additional Features Section */}
      <div className="px-8 lg:px-40 w-full h-auto pb-10 lg:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center"
        >
          <h1 className="text-center text-3xl lg:text-5xl font-bold text-gray-900 mb-1 lg:mb-3">
            Additional Features
          </h1>
          <p className="text-center px-2 text-xs lg:text-lg text-gray-600 max-w-3xl mb-10 mx-auto">
            Everything you need to run your billing operations smoothly
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 lg:p-3 gap-2 lg:gap-3">
          {[
            {
              icon: <IconDeviceMobile stroke={1.3} className="w-15 text-[#5faf4b] h-15 lg:w-25 lg:h-25" />,
              title: "Mobile App", 
              desc: "Manage your billing on the go with our mobile applications",
            },
            {
              icon: <IconWorld stroke={1.3} className="w-15 text-[#5faf4b] h-15 lg:w-25 lg:h-25" />,
              title: "MultiCurren",
              desc: "Support for 100+ currencies and automatic exchange rates",
            },
            {
              icon: <IconShield stroke={1.3} className="w-15 text-[#5faf4b] h-15 lg:w-25 lg:h-25" />,
              title: "Security",
              desc: "Bank-grade security with SOC 2 compliance and encryption",
            },
            {
              icon: <IconBolt stroke={1.3} className="w-15 text-[#5faf4b] h-15 lg:w-25 lg:h-25" />,
              title: "Integrations",
              desc: "Connect with 500+ apps and tools you already use",
            },
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.7,
                delay: index * 0.15,
                ease: "easeOut",
              }}
              className="bg-[#d9ffee0e] border border-gray-200 h-40 lg:h-65 rounded-xl lg:rounded-3xl flex flex-col items-center justify-center p-2 lg:p-10 gap-1 lg:gap-2"
            >
              {feature.icon}
              <h3 className="text-xl lg:text-2xl font-semibold text-[#0e527f]">
                {feature.title}
              </h3>
              <p className="text-xs lg:text-base text-center line-clamp-2">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <Footbar />
    </div>
  );
}