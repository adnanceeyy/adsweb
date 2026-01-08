import React, { useState } from "react";
import { motion } from "framer-motion";
import Footbar from "../components/footbar";
import footerImage from "/assets/fbg.jpeg";
import {
  IconClock,
  IconMail,
  IconMapPin,
  IconPhoneCall,
} from "@tabler/icons-react";

export default function Contactpage() {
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
      [e.target.id]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Construct the message
    let messageText = `*New Contact Form Submission*%0A%0A`;
    messageText += `*First Name:* ${formData.firstName || "-"}%0A`;
    messageText += `*Last Name:* ${formData.lastName || "-"}%0A`;
    messageText += `*Company:* ${formData.company || "Not provided"}%0A`;
    messageText += `*Phone:* ${formData.phone || "Not provided"}%0A`;
    messageText += `*Email:* ${formData.email}%0A`;
    messageText += `*Subject:* ${formData.subject || "No subject"}%0A%0A`;
    messageText += `*Message:*%0A${formData.message || "No message"}`;

    // WhatsApp number (India format without +)
    const phoneNumber = "9074917732";

    // WhatsApp URL
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${messageText}`;

    // Open WhatsApp in a new tab/window
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="bg-white w-full h-auto pt-10 font-montserrat lg:pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-emerald-50 to-emerald-30 py-12 lg:py-22 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl lg:text-6xl font-extrabold text-gray-900 mb-2 lg:mb-6">
            Contact <span className="bg-gradient-to-r from-emerald-500 to-emerald-600 bg-clip-text text-transparent">Us</span>
          </h1>
          <p className="text-sm lg:text-2xl text-gray-600 max-w-3xl mx-auto">
            Have questions about Finanxer? We're here to help. Get in touch with
            our team and we'll respond within 24 hours.
          </p>
        </div>
      </section>

      {/* Main Contact Section */}
      <div className="min-h-screen px-6 py-12 lg:px-70">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center">
            {/* Left: Form */}
            <motion.div
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="bg-white rounded-3xl shadow-lg border border-gray-200 p-8 lg:p-10"
            >
              <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Send us a message
              </h3>
              <p className="text-gray-600 mb-8">
                Fill out the form below and we'll get back to you as soon as
                possible.
              </p>

              <form className="space-y-6" onSubmit={handleSubmit}>
                {/* Name Fields */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="flex flex-col">
                    <label
                      htmlFor="firstName"
                      className="text-sm font-medium text-gray-700 mb-2"
                    >
                      First Name
                    </label>
                    <input
                      id="firstName"
                      type="text"
                      placeholder="John"
                      value={formData.firstName}
                      onChange={handleChange}
                      className="px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
                      required
                    />
                  </div>
                  <div className="flex flex-col">
                    <label
                      htmlFor="lastName"
                      className="text-sm font-medium text-gray-700 mb-2"
                    >
                      Last Name
                    </label>
                    <input
                      id="lastName"
                      type="text"
                      placeholder="Doe"
                      value={formData.lastName}
                      onChange={handleChange}
                      className="px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
                    />
                  </div>
                </div>

                {/* Company & Phone */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="flex flex-col">
                    <label
                      htmlFor="company"
                      className="text-sm font-medium text-gray-700 mb-2"
                    >
                      Company Name{" "}
                      <span className="text-gray-500 font-normal">(optional)</span>
                    </label>
                    <input
                      id="company"
                      type="text"
                      placeholder="Acme Corp"
                      value={formData.company}
                      onChange={handleChange}
                      className="px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label
                      htmlFor="phone"
                      className="text-sm font-medium text-gray-700 mb-2"
                    >
                      Phone Number{" "}
                      <span className="text-gray-500 font-normal">(optional)</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      placeholder="+1 (555) 123-4567"
                      value={formData.phone}
                      onChange={handleChange}
                      className="px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="flex flex-col">
                  <label
                    htmlFor="email"
                    className="text-sm font-medium text-gray-700 mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
                    required
                  />
                </div>

                {/* Subject */}
                <div className="flex flex-col">
                  <label
                    htmlFor="subject"
                    className="text-sm font-medium text-gray-700 mb-2"
                  >
                    Subject
                  </label>
                  <input
                    id="subject"
                    type="text"
                    placeholder="What's this about?"
                    value={formData.subject}
                    onChange={handleChange}
                    className="px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
                  />
                </div>

                {/* Message */}
                <div className="flex flex-col">
                  <label
                    htmlFor="message"
                    className="text-sm font-medium text-gray-700 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    placeholder="Tell us how we can help you..."
                    value={formData.message}
                    onChange={handleChange}
                    className="px-4 py-3 border border-gray-300 rounded-2xl resize-none focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
                    required
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  style={{ backgroundImage: `url(${footerImage})` }}
                  className="w-full text-white bg-center bg-cover font-semibold py-4 rounded-2xl transition duration-200 shadow-md hover:shadow-lg hover:brightness-110"
                >
                  Send Message
                </button>
              </form>
            </motion.div>

            {/* Right: Contact Info Cards */}
            <div className="py-8 px-2 lg:p-10 h-full min-h-[600px] relative overflow-hidden">
              <motion.h3
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="text-3xl lg:text-4xl font-bold text-gray-900 lg:mb-4 mb-1 text-center lg:text-left"
              >
                Get in Touch
              </motion.h3>
              <motion.p
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                className="text-gray-600 mb-8 text-center lg:text-left text-sm lg:text-lg"
              >
                We're here to help you succeed. Reach out to us through any of
                the following channels.
              </motion.p>

              {[
                {
                  icon: <IconMapPin size={22} />,
                  title: "Office Address",
                  content: (
                    <>
                      <p>India</p>
                      <p>7/1498A, KODAKKADAN HOUSE PANAI,</p>
                      <p>ANAKKAYAM PO Munduparmba Malappuram Ernad</p>
                      <p>Kerala 676509</p>
                    </>
                  ),
                },
                {
                  icon: <IconPhoneCall size={22} />,
                  title: "Phone",
                  content: <p>Contact: +91 90749 17732</p>,
                },
                {
                  icon: <IconMail size={22} />,
                  title: "Email",
                  content: (
                    <>
                      <p>Sales: sales@Finanxer.com</p>
                      <p>Support: support@Finanxer.com</p>
                      <p>General: hello@Finanxer.com</p>
                    </>
                  ),
                },
                {
                  icon: <IconClock size={22} />,
                  title: "Business Hours",
                  content: (
                    <>
                      <p>Monday - Friday: 9:00 AM - 6:00 PM PST</p>
                      <p>Saturday: 10:00 AM - 4:00 PM PST</p>
                      <p>Sunday: Closed</p>
                    </>
                  ),
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{
                    duration: 0.7,
                    delay: index * 0.15,
                    ease: "easeOut",
                  }}
                  className="w-full h-auto p-6 bg-white rounded-2xl border border-gray-200 mb-3"
                >
                  <div className="flex gap-2 mb-2 items-center">
                    {item.icon}
                    <p className="text-xl font-medium">{item.title}</p>
                  </div>
                  <div className="text-sm">{item.content}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footbar />
    </div>
  );
}