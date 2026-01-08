import React, { useRef, useState } from "react";
import { motion } from "framer-motion";

export default function Keys() {
  const scrollContainerRef = useRef(null);
  const [selectedFeature, setSelectedFeature] = useState(null);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -360, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 360, behavior: "smooth" });
    }
  };

  const openModal = (feature) => {
    setSelectedFeature(feature);
  };

  const closeModal = () => {
    setSelectedFeature(null);
  };

  const features = [
    {
      id: 1,
      title: "GST Compliance",
      description:
        "Our software takes the complexity out of GST. Automatically generate GST-compliant invoices, track input tax credit (ITC), and prepare all your GST returns (GSTR-1, GSTR-3B, GSTR-9) with accuracy. File directly or export data ready for the GST portal, ensuring you stay compliant and avoid penalties.",
      image: "/assets/keygst.jpg",
      alt: "GST Compliance Feature",
      learnMoreLink: "/features/gst-compliance",
    },
    {
      id: 2,
      title: "Inventory Management",
      description:
        "Keep track of your stock with ease. Real-time updates, expiry reminders, batch/serial tracking, and automated reorder alerts prevent stockouts and overstocking.",
      image: "/assets/keymanegment.jpg",
      alt: "Inventory Management Feature",
      learnMoreLink: "/features/inventory",
    },
    {
      id: 3,
      title: "Retail / POS Management",
      description:
        "Intuitive POS with barcode scanning, touch selection, multiple payment options (cash, card, UPI), real-time inventory sync, refunds, and automated reports.",
      image: "/assets/keypos.jpg",
      alt: "Retail POS Management Feature",
      learnMoreLink: "/features/pos",
    },
    {
      id: 4,
      title: "Financial Reports",
      description:
        "Powerful Profit & Loss, Balance Sheet, Cash Flow statements, and GST-ready reports with customizable filters for deep business insights.",
      image: "/assets/keyreport.jpg",
      alt: "Financial Reports Feature",
      learnMoreLink: "/features/reports",
    },
    {
      id: 5,
      title: "Automation",
      description:
        "Auto-send invoices via WhatsApp, payment reminders, stock alerts, expiry notifications, and daily closing reports for smoother operations.",
      image: "/assets/keyanalaise.jpg",
      alt: "Automation Feature",
      learnMoreLink: "/features/automation",
    },
    {
      id: 6,
      title: "Multiple Payment Options",
      description:
        "Accept UPI, cards, bank transfers, cheques, and cash. Seamless integration with popular payment gateways for faster collections.",
      image: "/assets/keympo.webp",
      alt: "Multiple Payment Options Feature",
      learnMoreLink: "/features/payments",
    },
    {
      id: 7,
      title: "In-built Dashboard",
      description:
        "Instant overview of cash balance, receivables, payables, stock levels, and revenue — all in one clean, actionable dashboard.",
      image: "/assets/keyDashboard.jpg",
      alt: "In-built Dashboard Feature",
      learnMoreLink: "/features/dashboard",
    },
    {
      id: 8,
      title: "Payment Reminder",
      description:
        "Automated, customizable payment due reminders sent directly to customers — improving cash flow with minimal effort.",
      image: "/assets/keyreminder.webp",
      alt: "Payment Reminder Feature",
      learnMoreLink: "/features/reminders",
    },
    {
      id: 9,
      title: "Multi Language Support",
      description:
        "Operate in your preferred language for better clarity and seamless collaboration across diverse teams.",
      image: "/assets/keylang.webp",
      alt: "Multi Language Support Feature",
      learnMoreLink: "/features/language",
    },
    {
      id: 10,
      title: "Remote Access from Anywhere",
      description:
        "Securely access your business data in real-time from any device — at home, office, or on the go.",
      image: "/assets/keyremote.jpg",
      alt: "Remote Access Feature",
      learnMoreLink: "/features/remote",
    },
  ];

  return (
    <section className="bg-white w-full py-0 lg:py-20 border-b border-gray-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        {/* Animated Heading */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center"
        >
        <h2 className="text-3xl lg:text-5xl font-bold text-center mb-1 lg:mb-4 bg-gradient-to-r from-emerald-500 to-emerald-600 bg-clip-text text-transparent leading-relaxed">
            Key <span className="text-[#0e527f]">Features</span>
          </h2>
        <p className="text-center text-[#0b4266] text-xs lg:text-base leading-relaxed max-w-4xl mx-auto px-8 mb-8 md:px-20 lg:mb-16">
            Comprehensive tools to streamline your billing operations
          </p>
        </motion.div>

        {/* Carousel with Navigation Buttons */}
        <div className="relative group">
          {/* Left Button */}
          <button
            onClick={scrollLeft}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 lg:w-10 lg:h-10 bg-white rounded-full shadow-lg border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-all opacity-80 hover:opacity-100 lg:-left-6 lg:-left-12"
            aria-label="Scroll left"
          >
            <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Right Button */}
          <button
            onClick={scrollRight}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 lg:w-10 lg:h-10 bg-white rounded-full shadow-lg border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-all opacity-80 hover:opacity-100 lg:-right-6 lg:-right-12"
            aria-label="Scroll right"
          >
            <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Scrollable Container with Animated Cards */}
          <div
            ref={scrollContainerRef}
            className="flex gap-4 lg:gap-8 overflow-x-auto pb-8 pt-4 scroll-smooth snap-x snap-mandatory hide-scrollbar overflow-y-hidden"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            <style jsx>{`
              .hide-scrollbar::-webkit-scrollbar {
                display: none;
              }
            `}</style>

            {features.map((feature, index) => (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.1, // Staggered entrance
                  ease: "easeOut",
                }}
                className="flex-none w-56 lg:w-62 h-80 lg:h-90 bg-white rounded-3xl border border-gray-300 transition-all duration-300 snap-center flex flex-col"
              >
                {/* Image */}
                <div className="relative w-full h-[58%] rounded-t-3xl overflow-hidden">
                  <img
                    src={feature.image}
                    alt={feature.alt}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300 grayscale-75"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-5 lg:h-20 bg-gradient-to-t from-white via-white/90 to-transparent pointer-events-none" />
                </div>

                {/* Content */}
                <div className="h-[42%] bg-white rounded-b-3xl p-1 lg:p-3 lg:pt-1 flex flex-col justify-between px-3">
                  <div>
                    <h3 className="text-base lg:text-lg font-bold text-gray-800 line-clamp-1 mb-1 lg:mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-xs lg:text-xs text-gray-700 line-clamp-4">
                      {feature.description}
                    </p>
                  </div>

                  <h3
                    onClick={() => openModal(feature)}
                    className="cursor-pointer text-[#5faf4b] hover:text-[#4ab647] text-sm lg:text-sm font-semibold mt-1 lg:mt-1 inline-flex items-center gap-1 transition-colors"
                  >
                    Learn more <span className="text-lg">→</span>
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* MODAL - Unchanged */}
      {selectedFeature && (
        <div
          className="fixed inset-0 z-50 flex justify-center items-center bg-black/50 backdrop-blur-lg"
          onClick={closeModal}
        >
          <div
            className="mt-8 max-w-4xl w-full max-h-[90vh] pointer-events-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-[80%] h-100 place-self-center lg:w-full lg:h-150 bg-emerald-400 border border-gray-200 rounded-3xl overflow-hidden animate-blob shadow-2xl">
              <div className="h-auto w-full">
                <img
                  className="h-full w-full object-cover bg-center bg-no-repeat"
                  src={selectedFeature.image}
                  alt={selectedFeature.title}
                />
              </div>

              <div className="absolute inset-x-0 bottom-0 bg-white px-4 py-3 lg:px-10 lg:py-8">
                <h2 className="text-2xl lg:text-4xl font-semibold lg:mb-4 text-[#5faf4b]">
                  {selectedFeature.title}
                </h2>
                <p className="text-sm lg:text-lg text-[#0e527f] leading-relaxed">
                  {selectedFeature.description}
                </p>
              </div>

              <div className="absolute inset-x-0 bottom-0 h-32 bg-white/70 backdrop-blur-lg -z-10" />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}