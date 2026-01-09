import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { IconCheck } from "@tabler/icons-react";
import Accordiun from "../components/accordiun";
import Footbar from "../components/footbar";

export default function Pricingpage() {

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen font-montserrat pt-10 lg:pt-14">
      {/* Hero Section */}
      <section
        className="bg-gradient-to-br from-emerald-50 to-white py-12 lg:py-22 px-6"
      >
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl lg:text-5xl font-extrabold text-gray-900 mb-1 lg:mb-6">
            Simple, <span className="bg-gradient-to-r from-emerald-500 to-emerald-600 bg-clip-text text-transparent">transparent</span> pricing
          </h1>
          <p className="text-xs lg:text-xl text-gray-600 max-w-3xl px-4 mx-auto">
            No setup fees, no hidden costs. Choose the plan that fits your
            business needs.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
<section className="py-8 lg:py-10 px-6 bg-white">
  <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
    {/* Free Plan */}
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="bg-white rounded-2xl shadow-md border border-gray-200 p-6 flex flex-col hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
    >
      <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-1">Free</h2>
      <p className="text-base text-gray-600 mb-4">Free forever</p>

      <ul className="space-y-3 flex-1 mb-8">
        {["Basic invoicing", "Unlimited clients", "Expense tracking", "Email support"].map((item) => (
          <li key={item} className="flex items-center gap-3 text-sm lg:text-base text-gray-700">
            <IconCheck size={16} className="text-emerald-500 flex-shrink-0" />
            {item}
          </li>
        ))}
      </ul>

      <button className="w-full py-2.5 px-4 bg-white border-2 border-gray-300 text-gray-900 text-base font-semibold rounded-xl hover:bg-gray-50 transition">
        Get started
      </button>
    </motion.div>

    {/* Pro Plan - Most Popular */}
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl shadow-xl border border-emerald-400 p-6 flex flex-col relative hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
    >
      <div className="absolute -top-2.5 left-1/2 -translate-x-1/2">
        <span className="bg-amber-400 text-amber-900 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow">
          Most Popular
        </span>
      </div>

      <h2 className="text-3xl lg:text-4xl font-bold text-white mb-1">$49</h2>
      <p className="text-base text-emerald-100 mb-4">Per month</p>

      <ul className="space-y-3 flex-1 mb-8 text-white">
        {["Everything in Free, plus", "Advanced reporting", "Priority support", "API access & integrations"].map((item) => (
          <li key={item} className="flex items-center gap-3 text-sm lg:text-base">
            <IconCheck size={16} className="text-white flex-shrink-0" />
            {item}
          </li>
        ))}
      </ul>

      <button className="w-full py-2.5 px-4 bg-white text-emerald-600 text-base font-bold rounded-xl hover:bg-emerald-50 transition shadow">
        Get started
      </button>
    </motion.div>

    {/* Enterprise Plan */}
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="bg-white rounded-2xl shadow-md border border-gray-200 p-6 flex flex-col hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
    >
      <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">Contact us</h2>

      <ul className="space-y-3 flex-1 mb-8">
        {["Custom solutions", "Dedicated account manager", "24/7 phone support"].map((item) => (
          <li key={item} className="flex items-center gap-3 text-sm lg:text-base text-gray-700">
            <IconCheck size={16} className="text-emerald-500 flex-shrink-0" />
            {item}
          </li>
        ))}
      </ul>

      <button className="w-full py-2.5 px-4 bg-white border-2 border-gray-300 text-gray-900 text-base font-semibold rounded-xl hover:bg-gray-50 transition">
        Contact sales
      </button>
    </motion.div>
  </div>
</section>
      {/* FAQ Section */}
      <section className="py-11 lg:py-22 px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-[26px] leading-8 lg:leading-none lg:text-5xl font-extrabold text-center text-gray-900 mb-3 lg:mb-16"
          >
            Frequently{" "}
            <span className="bg-gradient-to-r from-emerald-500 to-emerald-600 bg-clip-text text-transparent">
              Questions
            </span>
          </motion.h2>
          <Accordiun />
        </div>
      </section>

      <Footbar />
    </div>
  );
}