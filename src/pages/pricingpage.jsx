import React from "react";
import { motion } from "framer-motion";
import { IconCheck } from "@tabler/icons-react";
import Accordiun from "../components/accordiun";
import Footbar from "../components/footbar";

export default function Pricingpage() {
  return (
    <div className="bg-gray-50 min-h-screen font-montserrat pt-10 md:pt-20">
      {/* Hero Section */}
      <section
        className="bg-gradient-to-br from-emerald-50 to-white py-12 md:py-22 px-6"
      >
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl md:text-6xl font-extrabold text-gray-900 mb-1 md:mb-6">
            Simple, transparent pricing
          </h1>
          <p className="text-xs md:text-2xl text-gray-600 max-w-3xl px-4 mx-auto">
            No setup fees, no hidden costs. Choose the plan that fits your
            business needs.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-11 md:py-13 px-8 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-8">
          {/* Free Plan */}
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="bg-white rounded-3xl shadow-lg border border-gray-200 p-5 md:p-10 flex flex-col hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
          >
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 md:mb-2">
              Free
            </h2>
            <p className="text-lg md:text-xl text-gray-600 mb-6 md:mb-10">
              Free forever
            </p>

            <ul className="space-y-3 md:space-y-5 flex-1 mb-12">
              <li className="flex items-center gap-4 text-base md:text-lg text-gray-700">
                <IconCheck
                  size={18}
                  className="text-emerald-500 flex-shrink-0 md:w-6 md:h-6"
                />
                Basic invoicing
              </li>
              <li className="flex items-center gap-4 text-base md:text-lg text-gray-700">
                <IconCheck
                  size={18}
                  className="text-emerald-500 flex-shrink-0 md:w-6 md:h-6"
                />
                Unlimited clients
              </li>
              <li className="flex items-center gap-4 text-base md:text-lg text-gray-700">
                <IconCheck
                  size={18}
                  className="text-emerald-500 flex-shrink-0 md:w-6 md:h-6"
                />
                Expense tracking
              </li>
              <li className="flex items-center gap-4 text-base md:text-lg text-gray-700">
                <IconCheck
                  size={18}
                  className="text-emerald-500 flex-shrink-0 md:w-6 md:h-6"
                />
                Email support
              </li>
            </ul>

            <button className="w-full py-3 px-4 md:py-4 md:px-6 bg-white border-2 border-gray-300 text-gray-900 text-lg md:text-xl font-semibold rounded-2xl hover:bg-gray-50 transition">
              Get started
            </button>
          </motion.div>

          {/* Pro Plan - Most Popular */}
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-3xl shadow-2xl border border-emerald-400 p-5 md:p-10 flex flex-col relative hover:shadow-3xl hover:-translate-y-4 transition-all duration-300"
          >
            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
              <span className="bg-amber-400 text-amber-900 px-4 md:px-6 py-1 md:py-2 rounded-full text-xs md:text-sm font-bold uppercase tracking-wider shadow-md">
                Most Popular
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-extrabold text-white md:mb-2">$49</h2>
            <p className="text-lg md:text-xl text-emerald-100 pb-6 md:mb-10">Per month</p>

            <ul className="space-y-3 md:space-y-5 flex-1 mb-12 text-white">
              <li className="flex items-center gap-4 text-base md:text-lg">
                <IconCheck
                  size={18}
                  className="text-white flex-shrink-0 md:w-6 md:h-6"
                />
                Everything in Free, plus
              </li>
              <li className="flex items-center gap-4 text-base md:text-lg">
                <IconCheck
                  size={18}
                  className="text-white flex-shrink-0 md:w-6 md:h-6"
                />
                Advanced reporting
              </li>
              <li className="flex items-center gap-4 text-base md:text-lg">
                <IconCheck
                  size={18}
                  className="text-white flex-shrink-0 md:w-6 md:h-6"
                />
                Priority support
              </li>
              <li className="flex items-center gap-4 text-base md:text-lg">
                <IconCheck
                  size={18}
                  className="text-white flex-shrink-0 md:w-6 md:h-6"
                />
                API access & integrations
              </li>
            </ul>

            <button className="w-full py-3 px-4 md:py-4 md:px-6 bg-white text-emerald-600 text-lg md:text-xl font-bold rounded-2xl hover:bg-emerald-50 transition shadow-lg">
              Get started
            </button>
          </motion.div>

          {/* Enterprise Plan */}
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: 0.5, ease: "easeOut" }}
            className="bg-white rounded-3xl shadow-lg border border-gray-200 p-5 md:p-10 flex flex-col hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
          >
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-10">
              Contact us
            </h2>

            <ul className="space-y-3 md:space-y-5 flex-1 mb-12">
              <li className="flex items-center gap-4 text-base md:text-lg text-gray-700">
                <IconCheck
                  size={18}
                  className="text-emerald-500 flex-shrink-0 md:w-6 md:h-6"
                />
                Custom solutions
              </li>
              <li className="flex items-center gap-4 text-base md:text-lg text-gray-700">
                <IconCheck
                  size={18}
                  className="text-emerald-500 flex-shrink-0 md:w-6 md:h-6"
                />
                <p className="line-clamp-1">Dedicated account manager</p>
              </li>
              <li className="flex items-center gap-4 text-base md:text-lg text-gray-700">
                <IconCheck
                  size={18}
                  className="text-emerald-500 flex-shrink-0 md:w-6 md:h-6"
                />
                24/7 phone support
              </li>
            </ul>
            <button className="w-full py-3 px-4 md:py-4 md:px-6 bg-white border-2 border-gray-300 text-gray-900 text-lg md:text-xl font-semibold rounded-2xl hover:bg-gray-50 transition">
              Contact sales
            </button>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-11 md:py-22 px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-[26px] leading-8 md:leading-none md:text-5xl font-extrabold text-center text-gray-900 mb-3 md:mb-16"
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