import React, { useState } from "react";
import { motion } from "framer-motion";
import footerImage from "/assets/fbg.jpeg";
import { Listbox } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/24/solid";
import { IconCalendarEvent, IconClock, IconUsers } from "@tabler/icons-react";
import Footbar from "../components/footbar";

// Company Size & Demo Time Options
const companySizes = [
  { value: "", label: "Select size" },
  { value: "1-10", label: "1–10 employees" },
  { value: "11-50", label: "11–50 employees" },
  { value: "51-200", label: "51–200 employees" },
  { value: "201-500", label: "201–500 employees" },
  { value: "501-1000", label: "501–1,000 employees" },
  { value: "1001+", label: "1,001+ employees" },
];

const demoTimes = [
  { value: "", label: "Select a time" },
  { value: "morning", label: "Morning (9 AM – 12 PM)" },
  { value: "afternoon", label: "Afternoon (12 PM – 3 PM)" },
  { value: "late-afternoon", label: "Late Afternoon (3 PM – 6 PM)" },
  { value: "any", label: "Any time" },
];

export default function Demopage() {
  const [selectedSize, setSelectedSize] = useState(companySizes[0]);
  const [selectedTime, setSelectedTime] = useState(demoTimes[0]);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    company: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Build WhatsApp message
    let messageText = `*New Demo Request*%0A%0A`;
    messageText += `*First Name:* ${formData.firstName || "-"}%0A`;
    messageText += `*Last Name:* ${formData.lastName || "-"}%0A`;
    messageText += `*Company:* ${formData.company || "Not provided"}%0A`;
    messageText += `*Phone:* ${formData.phone || "Not provided"}%0A`;
    messageText += `*Email:* ${formData.email}%0A`;
    messageText += `*Company Size:* ${
      selectedSize.label === "Select size" ? "Not selected" : selectedSize.label
    }%0A`;
    messageText += `*Preferred Demo Time:* ${
      selectedTime.label === "Select a time"
        ? "Not selected"
        : selectedTime.label
    }%0A`;
    messageText += `*Subject:* ${formData.subject || "No subject"}%0A%0A`;
    messageText += `*Billing Needs / Message:*%0A${
      formData.message || "No message provided"
    }`;

    // WhatsApp number (without +91)
    const phoneNumber = "9074917732";

    // WhatsApp URL with pre-filled text
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${messageText}`;

    // Open WhatsApp
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="bg-white w-full h-auto pt-10 font-montserrat lg:pt-12">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-emerald-50 to-emerald-30 py-12 lg:py-22 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl lg:text-5xl font-extrabold text-gray-900 mb-2 lg:mb-6">
            Request a{" "}
            <span className="bg-gradient-to-r from-emerald-500 to-emerald-600 bg-clip-text text-transparent">
              Demo
            </span>
          </h1>
          <p className="text-sm lg:text-xl text-gray-600 max-w-4xl mx-auto">
            See Finanxer in action. Schedule a personalized demo with our team
            and discover how we can transform your billing process.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="min-h-screen px-6 py-6 lg:py-12 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center">
            {/* Left: Form */}
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="bg-white rounded-2xl lg:rounded-3xl shadow-lg border border-gray-200 p-4 lg:p-10 w-full lg:h-[110vh]"
            >
              <h3 className="text-xl lg:text-3xl font-bold text-gray-900 lg:mb-2">
                Schedule Your Demo
              </h3>
              <p className="text-gray-600 text-xs lg:text-sm mb-3 lg:mb-8">
                Fill out the form below and we'll get back to you within 24
                hours to schedule your demo.
              </p>

              <form className="space-y-4 lg:space-y-6" onSubmit={handleSubmit}>
                {/* Name Fields */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 lg:gap-6">
                  <div className="flex flex-col">
                    <label className="text-xs lg:text-sm font-medium text-gray-700 mb-1 lg:mb-2">
                      First Name
                    </label>
                    <input
                      id="firstName"
                      name="firstName"
                      type="text"
                      placeholder="John"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                      className="px-1 py-1 text-sm lg:text-lg lg:px-4 lg:py-3 border border-gray-300 rounded-xl lg:rounded-2xl focus:outline-none transition"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-xs lg:text-sm font-medium text-gray-700 mb-1 lg:mb-2">
                      Last Name
                    </label>
                    <input
                      id="lastName"
                      name="lastName"
                      type="text"
                      placeholder="Doe"
                      value={formData.lastName}
                      onChange={handleChange}
                      className="px-2 py-2 text-sm lg:text-lg lg:px-4 lg:py-3 border border-gray-300 rounded-xl lg:rounded-2xl focus:outline-none transition"
                    />
                  </div>
                </div>

                {/* Company & Phone */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 lg:gap-6">
                  <div className="flex flex-col">
                    <label className="text-xs lg:text-sm font-medium text-gray-700 mb-1 lg:mb-2">
                      Company Name{" "}
                      <span className="text-gray-500 font-normal">
                        (optional)
                      </span>
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      placeholder="Acme Corp"
                      value={formData.company}
                      onChange={handleChange}
                      className="px-2 py-2 text-sm lg:text-lg lg:px-4 lg:py-3 border border-gray-300 rounded-xl lg:rounded-2xl focus:outline-none transition"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-xs lg:text-sm font-medium text-gray-700 mb-1 lg:mb-2">
                      Phone Number{" "}
                      <span className="text-gray-500 font-normal">
                        (optional)
                      </span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+1 (555) 123-4567"
                      value={formData.phone}
                      onChange={handleChange}
                      className="px-2 py-2 text-sm lg:text-lg lg:px-4 lg:py-3 border border-gray-300 rounded-xl lg:rounded-2xl focus:outline-none transition"
                    />
                  </div>
                </div>

                {/* Company Size & Demo Time */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="flex flex-col">
                    <label className="text-xs lg:text-sm font-medium text-gray-700 mb-1 lg:mb-2">
                      Company Size
                    </label>
                    <Listbox value={selectedSize} onChange={setSelectedSize}>
                      <div className="relative">
                        <Listbox.Button className="relative w-full px-2 py-2 lg:px-4 lg:py-3 text-left bg-white border border-gray-300 rounded-xl lg:rounded-2xl focus:outline-none text-sm lg:text-lg transition">
                          <span className="block truncate">
                            {selectedSize.label}
                          </span>
                          <span className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
                            <ChevronDownIcon className="w-5 h-5 text-gray-400" />
                          </span>
                        </Listbox.Button>
                        <Listbox.Options className="absolute text-sm z-20 mt-1 lg:mt-2 w-full overflow-auto bg-white border border-gray-200 rounded-xl lg:rounded-2xl shadow-lg max-h-60 py-1 focus:outline-none">
                          {companySizes.map((size) => (
                            <Listbox.Option
                              key={size.value}
                              value={size}
                              disabled={size.value === ""}
                              className={({ active, selected }) =>
                                `relative cursor-pointer select-none py-2 px-2 lg:py-3 lg:px-4 transition ${
                                  selected
                                    ? "bg-green-500 text-white"
                                    : active
                                    ? "bg-green-100 text-gray-900"
                                    : "text-gray-900"
                                } ${size.value === "" ? "text-gray-400" : ""}`
                              }
                            >
                              <span className="block truncate font-medium">
                                {size.label}
                              </span>
                            </Listbox.Option>
                          ))}
                        </Listbox.Options>
                      </div>
                    </Listbox>
                  </div>

                  <div className="flex flex-col">
                    <label className="text-xs lg:text-sm font-medium text-gray-700 mb-1 lg:mb-2">
                      Preferred Demo Time
                    </label>
                    <Listbox value={selectedTime} onChange={setSelectedTime}>
                      <div className="relative">
                        <Listbox.Button className="relative w-full px-2 py-2 lg:px-4 lg:py-3 text-left bg-white border border-gray-300 rounded-xl lg:rounded-2xl focus:outline-none text-sm lg:text-lg transition">
                          <span className="block truncate">
                            {selectedTime.label}
                          </span>
                          <span className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
                            <ChevronDownIcon className="w-5 h-5 text-gray-400" />
                          </span>
                        </Listbox.Button>
                        <Listbox.Options className="absolute text-sm z-20 mt-1 lg:mt-2 w-full overflow-auto bg-white border border-gray-200 rounded-xl lg:rounded-2xl shadow-lg max-h-60 py-1 focus:outline-none">
                          {demoTimes.map((time) => (
                            <Listbox.Option
                              key={time.value}
                              value={time}
                              disabled={time.value === ""}
                              className={({ active, selected }) =>
                                `relative cursor-pointer select-none py-2 px-2 lg:py-3 lg:px-4 transition ${
                                  selected
                                    ? "bg-green-500 text-white"
                                    : active
                                    ? "bg-green-100 text-gray-900"
                                    : "text-gray-900"
                                } ${time.value === "" ? "text-gray-400" : ""}`
                              }
                            >
                              <span className="block truncate font-medium">
                                {time.label}
                              </span>
                            </Listbox.Option>
                          ))}
                        </Listbox.Options>
                      </div>
                    </Listbox>
                  </div>
                </div>

                {/* Email, Subject, Message */}
                <div className="flex flex-col">
                  <label className="text-xs lg:text-sm font-medium text-gray-700 mb-1 lg:mb-2">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="px-2 py-2 text-sm lg:text-lg lg:px-4 lg:py-3 border border-gray-300 rounded-xl lg:rounded-2xl focus:outline-none transition"
                  />
                </div>

                <div className="flex flex-col">
                  <label className="text-xs lg:text-sm font-medium text-gray-700 mb-1 lg:mb-2">
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    placeholder="What's this about?"
                    value={formData.subject}
                    onChange={handleChange}
                    className="px-2 py-2 text-sm lg:text-lg lg:px-4 lg:py-3 border border-gray-300 rounded-xl lg:rounded-2xl focus:outline-none transition"
                  />
                </div>

                <div className="flex flex-col">
                  <label className="text-xs lg:text-sm font-medium text-gray-700 mb-1 lg:mb-2">
                    Tell us about your billing needs
                  </label>
                  <input
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="What challenges are you facing with your current billing system? What features are most important to you?"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="px-2 py-2 text-sm lg:text-lg lg:px-4 lg:py-3 border border-gray-300 rounded-xl lg:rounded-2xl resize-none focus:outline-none transition"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full text-white bg-center bg-cover font-semibold py-2 rounded-xl lg:py-4 lg:rounded-2xl transition duration-200 shadow-md hover:shadow-lg hover:brightness-110"
                  style={{ backgroundImage: `url(${footerImage})` }}
                >
                  Request Demo
                </button>
              </form>
            </motion.div>

            {/* Right: What to Expect */}
            <div className="p-2 py-6 lg:p-6 h-auto w-full lg:h-[110vh]">
              <motion.h3
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="text-xl lg:text-3xl font-bold text-gray-900 mb-6 lg:mb-10"
              >
                What to Expect
              </motion.h3>

              {[
                {
                  icon: <IconCalendarEvent size={20} className="lg:size-6" />,
                  title: "30-Minute Personalized Demo",
                  desc: "Our product expert will walk you through Finanxer's features tailored to your specific needs.",
                },
                {
                  icon: <IconUsers size={20} className="lg:size-6" />,
                  title: "Q&A Session",
                  desc: "Ask questions about features, pricing, implementation, and how Finanxer fits your workflow.",
                },
                {
                  icon: <IconClock size={20} className="lg:size-6" />,
                  title: "Custom Implementation Plan",
                  desc: "Get a roadmap for implementing Finanxer in your organization with timeline and best practices.",
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.7,
                    delay: index * 0.2,
                    ease: "easeOut",
                  }}
                  className="mb-8 lg:mb-13"
                >
                  <div className="flex items-center gap-2 mb-2 opacity-90">
                    {item.icon}
                    <p className="text-base lg:text-xl font-semibold text-gray-900 opacity-95">
                      {item.title}
                    </p>
                  </div>
                  <p className="font-medium text-sm lg:text-base opacity-60">
                    {item.desc}
                  </p>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.6, ease: "easeOut" }}
                className="p-3 lg:p-4 border border-gray-300 rounded-2xl bg-white"
              >
                <h3 className="text-base lg:text-lg font-semibold mb-1 lg:mb-3 opacity-90">
                  Demo Highlights
                </h3>
                <ul className="text-sm lg:text-base space-y-1 opacity-60">
                  <li>• Invoice creation and customization</li>
                  <li>• Payment processing and tracking</li>
                  <li>• Subscription management</li>
                  <li>• Analytics and reporting</li>
                  <li>• Customer portal</li>
                  <li>• Integration capabilities</li>
                </ul>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      <Footbar />
    </div>
  );
}
