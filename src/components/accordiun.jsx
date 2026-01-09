import React, { useState } from "react";
import { ChevronDown } from "lucide-react"; // Optional: for nice chevron icon

export default function Accordion() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleItem = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

const items = [
    {
      title: "What payment methods do you accept?",
      content:
        "We accept all major credit cards, including Visa, Mastercard, and American Express. We also support payments via PayPal and bank transfers.",
    },
    {
      title: "Can I upgrade or downgrade my plan at any time?",
      content:
        "Yes, you can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle, and we'll prorate any differences.",
    },
    {
      title: "Do you offer discounts for non-profit organizations?",
      content:
        "Yes, we offer special pricing for qualified non-profit organizations. Please contact our sales team for more information about our non-profit program.",
    },
    {
      title: "Is there a free trial available?",
      content:
        "Our Starter plan is free forever with basic features. For our Growth plan, we offer a 14-day free trial with full access to all features.",
    },
    {
      title: "What kind of support do you provide?",
      content:
        "We provide email support for all plans, priority support for Growth plan users, and dedicated 24/7 support for Enterprise customers. We also have a comprehensive knowledge base and video tutorials.",
    },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto py-6 px-1 lg:py-8 lg:px-4">
      <div className="flex flex-col gap-3">
        {items.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-lg lg:rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
          >
            <button
              onClick={() => toggleItem(index)}
              className="w-full px-3 py-2 lg:px-4 lg:py-4 flex justify-between items-center text-left hover:bg-gray-50 transition-colors"
              aria-expanded={openIndex === index}
              aria-controls={`accordion-panel-${index}`}
            >
              <h3 className="text-sm lg:text-base font-medium text-gray-900">
                {item.title}
              </h3>
              <ChevronDown
                className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${
                  openIndex === index ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              id={`accordion-panel-${index}`}
              className={`overflow-hidden transition-all duration-500 ease-in-out ${
                openIndex === index ? "max-h-96" : "max-h-0"
              }`}
            >
              <div className="px-3 lg:px-5 pb-3 lg:pb-5 pt-1 lg:pt-2">
                <p className="text-xs lg:text-base text-gray-600 leading-relaxed">{item.content}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
