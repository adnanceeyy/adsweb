import {
  IconFileInvoice,
  IconCheck,
  IconCreditCard,
  IconFileAnalytics,
  IconChartArea,
  IconUsers,
} from "@tabler/icons-react";
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function CoreProducts() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 15%",
          end: "+=1000",
          pin: true,
          scrub: 2,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.to(".card1", { y: 0 }, 0);
      tl.to(".card2", { y: 20 }, 0.2);
      tl.to(".card3", { y: 40 }, 0.6);
      tl.to(".card4", { y: 60 }, 0.9);
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <div
        ref={containerRef}
        className="body pb-20 md:pb-30 py-10 md:py-20 px-3 md:px-5 w-full h-[80vh] bg-white relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto relative h-full">
          {/* Card 1 */}
          <div className="card1 w-full max-w-7xl h-full absolute inset-0 bg-[#ffffff] border border-gray-200 rounded-3xl flex flex-col md:flex-row overflow-hidden shadow-lg">
            <div className="w-full  md:w-1/2 p-5 md:p-10 md:pr-30 flex flex-col justify-center text-[#093653] bg-white">
              <IconFileInvoice
                className="bg-[#56cb99] p-3 rounded-full mb-5 text-white w-20 h-20 md:w-24 md:h-24"
                stroke={1.5}
              />
              <h3 className="text-2xl md:text-4xl font-semibold mb-4">
                Smart Invoicing
              </h3>
              <p className="text-sm md:text-lg mb-6 opacity-90">
                Create, send, and track professional invoices effortlessly.
                Automate reminders, manage taxes, and get paid faster.
              </p>
              <ul className="space-y-3 text-sm md:text-lg">
                <li className="flex items-center gap-3">
                  <IconCheck size={22} className="text-[#56cb99]" />
                  GST-ready invoices
                </li>
                <li className="flex items-center gap-3">
                  <IconCheck size={22} className="text-[#56cb99]" />
                  Automatic payment reminders
                </li>
                <li className="flex items-center gap-3">
                  <IconCheck size={22} className="text-[#56cb99]" />
                  Multiple payment options
                </li>
                <li className="flex items-center gap-3">
                  <IconCheck size={22} className="text-[#56cb99]" />
                  Real-time invoice tracking
                </li>
              </ul>
              <button className="text-sm md:text-lg mt-8 w-fit bg-[#093653] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#093653dd] transition">
                Explore Invoicing
              </button>
            </div>
            <div className="w-full md:w-1/2 relative flex items-center justify-center bg-white"></div>
            <div className="absolute -bottom-5 -right-5 md:w-192 md:h-148 bg-green-300 rounded-tl-4xl opacity-70 border overflow-hidden"><img className="w-full h-full bg-cover" src="src/assets/SmartInvoicing.png" alt="" /></div>
          </div>
          {/* Card 2 */}
          <div className="card2 w-full max-w-7xl h-full absolute inset-0 translate-y-180 bg-[#ffffff] border border-gray-200 rounded-3xl flex flex-col md:flex-row overflow-hidden shadow-lg">
            <div className="w-full md:w-1/2 p-5 md:p-10 md:pr-30 flex flex-col justify-center text-[#093653] bg-white">
              <IconCreditCard
                className="bg-[#56cb99] p-3 rounded-full mb-5 text-white w-20 h-20 md:w-24 md:h-24"
                stroke={1.5}
              />
              <h3 className="text-2xl md:text-4xl font-semibold mb-4">Subscriptions</h3>
              <p className="text-sm md:text-lg mb-6 opacity-90">
                Manage recurring revenue with flexible plans, automated billing
                cycles, and customer self-service.
              </p>
              <ul className="space-y-3 text-sm md:text-lg">
                <li className="flex items-center gap-3">
                  <IconCheck size={22} className="text-[#56cb99]" />
                  Easy Access
                </li>
                <li className="flex items-center gap-3">
                  <IconCheck size={22} className="text-[#56cb99]" />
                  Cost Effective
                </li>
                <li className="flex items-center gap-3">
                  <IconCheck size={22} className="text-[#56cb99]" />
                  Convenience
                </li>
                <li className="flex items-center gap-3">
                  <IconCheck size={22} className="text-[#56cb99]" />
                  Regular Updates
                </li>
              </ul>
              <button className="text-sm md:text-lg mt-8 w-fit bg-[#093653] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#093653dd] transition">
                Explore Subscriptions
              </button>
            </div>
            <div className="w-full md:w-1/2 relative flex items-center justify-center bg-white"></div>
            <div className="absolute -bottom-5 -right-5 md:w-192 md:h-148 bg-green-300 rounded-tl-4xl opacity-70"></div>
          </div>

          {/* Card 3 */}
          <div className="card3 w-full max-w-7xl h-full absolute inset-0 translate-y-300 bg-[#ffffff] border border-gray-200 rounded-3xl flex flex-col md:flex-row overflow-hidden shadow-lg">
            <div className="w-full md:w-1/2 p-5 md:p-10 md:pr-30 flex flex-col justify-center text-[#093653] bg-white">
              <IconChartArea
                className="bg-[#56cb99] p-3 rounded-full mb-5 text-white w-20 h-20 md:w-24 md:h-24"
                stroke={1.5}
              />
              <h3 className="text-2xl md:text-4xl font-semibold mb-4">Analytics</h3>
              <p className="text-sm md:text-lg mb-6 opacity-90">
                Visualize your revenue, customers, and growth with real-time
                dashboards and exportable reports.
              </p>
              <ul className="space-y-3 text-sm md:text-lg">
                <li className="flex items-center gap-3">
                  <IconCheck size={22} className="text-[#56cb99]" />
                  Analytics means understanding data
                </li>
                <li className="flex items-center gap-3">
                  <IconCheck size={22} className="text-[#56cb99]" />t helps in
                  better decisions
                </li>
                <li className="flex items-center gap-3">
                  <IconCheck size={22} className="text-[#56cb99]" />
                  Finds patterns and trends
                </li>
                <li className="flex items-center gap-3">
                  <IconCheck size={22} className="text-[#56cb99]" />
                  Saves time and money
                </li>
              </ul>
              <button className="text-sm md:text-lg mt-8 w-fit bg-[#093653] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#093653dd] transition">
                Explore Analytics
              </button>
            </div>
            <div className="w-full md:w-1/2 relative flex items-center justify-center bg-white"></div>
            <div className="absolute -bottom-5 -right-5 md:w-192 md:h-148 bg-green-300 rounded-tl-4xl opacity-70"></div>
          </div>

          {/* Card 4 */}
          <div className="card4 w-full max-w-7xl h-full absolute inset-0 translate-y-450 bg-[#ffffff] border border-gray-200 rounded-3xl flex flex-col md:flex-row overflow-hidden shadow-lg">
            <div className="w-full md:w-1/2 p-5 md:p-10 md:pr-30 flex flex-col justify-center text-[#093653] bg-white">
              <IconUsers
                className="bg-[#56cb99] p-3 rounded-full mb-5 text-white w-20 h-20 md:w-24 md:h-24"
                stroke={1.5}
              />
              <h3 className="text-2xl md:text-4xl font-semibold mb-4">Customer Portal</h3>
              <p className="text-sm md:text-lg mb-6 opacity-90">
                Empower your customers to manage subscriptions, view invoices,
                and update payment methods securely.
              </p>
              <ul className="space-y-3 text-sm md:text-lg">
                <li className="flex items-center gap-3">
                  <IconCheck size={22} className="text-[#56cb99]" />
                  24/7 Access
                </li>
                <li className="flex items-center gap-3">
                  <IconCheck size={22} className="text-[#56cb99]" />
                  Order & Status Tracking
                </li>
                <li className="flex items-center gap-3">
                  <IconCheck size={22} className="text-[#56cb99]" />
                  Secure & Personalized
                </li>
                <li className="flex items-center gap-3">
                  <IconCheck size={22} className="text-[#56cb99]" />
                  Support & Communication
                </li>
              </ul>
              <button className="text-sm md:text-lg mt-8 w-fit bg-[#093653] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#093653dd] transition">
                Explore Portal
              </button>
            </div>
            <div className="w-full md:w-1/2 relative flex items-center justify-center bg-white"></div>
            <div className="absolute -bottom-5 -right-5 md:w-192 md:h-148 bg-green-300 rounded-tl-4xl opacity-70"></div>
          </div>
        </div>
      </div>
    </>
  );
}
