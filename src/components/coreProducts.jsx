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
          start: "top 16%",
          end: "+=1000",
          pin: true,
          scrub: 4,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.to(".card1", { y: 0 }, 0);
      tl.to(".card2", { y: 10 }, 0.2);    // Changed to y: 0 (full reveal)
      tl.to(".card3", { y: 20 }, 0.6);    // Changed to y: 0 and longer spacing
      tl.to(".card4", { y: 30 }, 1.2);    // Longer time for smooth reveal
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <div
        ref={containerRef}
        className="body pb-2 lg:pb-30 py-2 lg:py-14 px-8 lg:px-10 w-full h-[70vh] lg:h-[90vh] bg-white relative overflow-hidden"
      >
        <div className="max-w-2xl md:max-w-5xl mx-auto relative h-full">
          {/* Card 1 */}
          <div className="card1 w-full max-w-5xl h-120 absolute inset-0 bg-white border border-gray-100 rounded-3xl flex flex-col lg:flex-row overflow-hidden shadow-lg translate-y-0">
            <div className="w-full h-full lg:w-1/2 p-5 lg:p-7 lg:pr-33 flex flex-col justify-center text-[#093653] bg-white">
              <IconFileInvoice
                className="bg-[#b2cb56] p-3 rounded-full mb-3 text-[white] w-20 h-20"
                stroke={1.5}
              />
              <h3 className="text-2xl lg:text-3xl font-semibold mb-3">
                Smart Invoicing
              </h3>
              <p className="text-sm lg:text-sm mb-6 opacity-90">
                Create, send, and track professional invoices effortlessly.
                Automate reminders, manage taxes, and get paid faster.
              </p>
              <ul className="space-y-3 text-sm lg:text-sm">
                <li className="flex items-center gap-3">
                  <IconCheck size={20} className="text-[#56cb99]" />
                  GST-ready invoices
                </li>
                <li className="flex items-center gap-3">
                  <IconCheck size={20} className="text-[#56cb99]" />
                  Automatic payment reminders
                </li>
                <li className="flex items-center gap-3">
                  <IconCheck size={20} className="text-[#56cb99]" />
                  Multiple payment options
                </li>
                <li className="flex items-center gap-3">
                  <IconCheck size={20} className="text-[#56cb99]" />
                  Real-time invoice tracking
                </li>
              </ul>
              <button className="text-sm lg:text-sm mt-6 w-fit bg-[#093653] text-white px-4 py-3 rounded-xl font-semibold hover:bg-[#093653dd] transition">
                Explore Invoicing
              </button>
            </div>
            <div className="w-full lg:w-1/2 relative flex items-center justify-center bg-white"></div>
            <div className="absolute w-0 h-0 -bottom-5 -right-5 lg:w-158 lg:h-115 bg-white rounded-tl-4xl overflow-hidden">
              <img
                className="w-full h-full bg-cover"
                src="https://imgs.search.brave.com/FlpYCXpI6cwbaYKdcLcuj5uRbVS8aBeUE3RnbF_AqAM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/bW9vbmludm9pY2Uu/Y29tL2ltYWdlL2lt/YWdlcy9ob21lX2lt/YWdlcy9pbnZvaWNl/LW5ldy1iYW5uZXJf/NHgud2VicA"
                alt=""
              />
            </div>
          </div>

          {/* Card 2 */}
          <div className="card2 w-full max-w-7xl h-120 absolute inset-0 bg-[#ffffff] border border-gray-100 rounded-3xl flex flex-col lg:flex-row overflow-hidden shadow-lg translate-y-145 md:translate-y-160">  {/* Reduced from 180 */}
            <div className="w-full h-full lg:w-1/2 p-5 lg:p-7 lg:pr-33 flex flex-col justify-center text-[#093653] bg-white">
              <IconCreditCard
                className="bg-[#56cb99] p-3 rounded-full mb-5 text-white w-20 h-20"
                stroke={1.5}
              />
              <h3 className="text-2xl lg:text-3xl font-semibold mb-3">
                Subscriptions
              </h3>
              <p className="text-sm lg:text-sm mb-6 opacity-90">
                Manage recurring revenue with flexible plans, automated billing
                cycles, and customer self-service.
              </p>
              <ul className="space-y-3 text-sm lg:text-sm">
                <li className="flex items-center gap-3">
                  <IconCheck size={20} className="text-[#56cb99]" />
                  Easy Access
                </li>
                <li className="flex items-center gap-3">
                  <IconCheck size={20} className="text-[#56cb99]" />
                  Cost Effective
                </li>
                <li className="flex items-center gap-3">
                  <IconCheck size={20} className="text-[#56cb99]" />
                  Convenience
                </li>
                <li className="flex items-center gap-3">
                  <IconCheck size={20} className="text-[#56cb99]" />
                  Regular Updates
                </li>
              </ul>
              <button className="text-sm lg:text-sm mt-6 w-fit bg-[#093653] text-white px-4 py-3 rounded-xl font-semibold hover:bg-[#093653dd] transition">
                Explore Subscriptions
              </button>
            </div>
            <div className="w-full lg:w-1/2 relative flex items-center justify-center bg-white"></div>
            <div className="absolute w-0 h-0 -bottom-5 -right-5 lg:w-158 lg:h-115 bg-[#5faf4b] rounded-tl-4xl overflow-hidden">
              <img
                className="w-full h-full object-cover"
                src="https://imgs.search.brave.com/x2hj7aKHdcQenPflwqXittVzzqa9auVnLWUii0O0LT4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBn/LzE1LzQ0LzkyLzg1/LzM2MF9GXzE1NDQ5/Mjg1NTRfSXBJUjRp/cmlvamp3eFlVNkIw/VmJ6T2Z6dkxmY1Nv/eXcuanBn"
                alt=""
              />
            </div>
          </div>

          {/* Card 3 */}
          <div className="card3 w-full max-w-7xl h-120 absolute inset-0 bg-[#ffffff] border border-gray-100 rounded-3xl flex flex-col lg:flex-row overflow-hidden shadow-lg translate-y-192">  {/* Reduced + consistent spacing */}
            <div className="w-full h-full lg:w-1/2 p-5 lg:p-7 lg:pr-33 flex flex-col justify-center text-[#093653] bg-white">
              <IconChartArea
                className="bg-[#cb7156] p-3 rounded-full mb-5 text-white w-20 h-20"
                stroke={1.5}
              />
              <h3 className="text-2xl lg:text-3xl font-semibold mb-3">
                Analytics
              </h3>
              <p className="text-sm lg:text-sm mb-6 opacity-90">
                Visualize your revenue, customers, and growth with real-time
                dashboards and exportable reports.
              </p>
              <ul className="space-y-3 text-sm lg:text-sm">
                <li className="flex items-center gap-3">
                  <IconCheck size={20} className="text-[#56cb99]" />
                  Analytics means understanding data
                </li>
                <li className="flex items-center gap-3">
                  <IconCheck size={20} className="text-[#56cb99]" />
                  It helps in better decisions
                </li>
                <li className="flex items-center gap-3">
                  <IconCheck size={20} className="text-[#56cb99]" />
                  Finds patterns and trends
                </li>
                <li className="flex items-center gap-3">
                  <IconCheck size={20} className="text-[#56cb99]" />
                  Saves time and money
                </li>
              </ul>
              <button className="text-sm lg:text-sm mt-6 w-fit bg-[#093653] text-white px-4 py-3 rounded-xl font-semibold hover:bg-[#093653dd] transition">
                Explore Analytics
              </button>
            </div>
            <div className="w-full lg:w-1/2 relative flex items-center justify-center bg-white"></div>
            <div className="absolute w-0 h-0 -bottom-5 -right-5 lg:w-158 lg:h-115 bg-[#5faf4b] rounded-tl-4xl overflow-hidden">
              <img
                className="w-full h-full object-cover"
                src="https://imgs.search.brave.com/P-yYt_0I2625hM16o2A-ENp6Su5Df0e1VSFKmg1KApQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTQx/NDM3ODg2Mi9waG90/by9idXNpbmVzc3dv/bWFuLXdvcmtpbmct/b24tYS10YWJsZXQt/c2NyZWVuLWFuYWx5/emluZy1ncmFwaHMt/ZG9pbmctbWFya2V0/aW5nLXNlby1kYXRh/LXJlc2VhcmNoLndl/YnA_YT0xJmI9MSZz/PTYxMng2MTImdz0w/Jms9MjAmYz1kcDJ2/Q2M1YjhVLXdlam81/NngtOXptYmdkazRS/dEg4NEtTajMxRUht/UTZFPQ"
                alt=""
              />
            </div>
          </div>

          {/* Card 4 */}
          <div className="card4 w-full max-w-7xl h-120 absolute inset-0 bg-[#ffffff] border border-gray-100 rounded-3xl flex flex-col lg:flex-row overflow-hidden shadow-lg translate-y-200">  {/* Reduced + consistent spacing */}
            <div className="w-full h-full lg:w-1/2 p-5 lg:p-7 lg:pr-33 flex flex-col justify-center text-[#093653] bg-white">
              <IconUsers
                className="bg-[#565ecb] p-3 rounded-full mb-5 text-white w-20 h-20"
                stroke={1.5}
              />
              <h3 className="text-2xl lg:text-3xl font-semibold mb-3">
                Customer Portal
              </h3>
              <p className="text-sm lg:text-sm mb-6 opacity-90">
                Empower your customers to manage subscriptions, view invoices,
                and update payment methods securely.
              </p>
              <ul className="space-y-3 text-sm lg:text-sm">
                <li className="flex items-center gap-3">
                  <IconCheck size={20} className="text-[#56cb99]" />
                  24/7 Access
                </li>
                <li className="flex items-center gap-3">
                  <IconCheck size={20} className="text-[#56cb99]" />
                  Order & Status Tracking
                </li>
                <li className="flex items-center gap-3">
                  <IconCheck size={20} className="text-[#56cb99]" />
                  Secure & Personalized
                </li>
                <li className="flex items-center gap-3">
                  <IconCheck size={20} className="text-[#56cb99]" />
                  Support & Communication
                </li>
              </ul>
              <button className="text-sm lg:text-sm mt-6 w-fit bg-[#093653] text-white px-4 py-3 rounded-xl font-semibold hover:bg-[#093653dd] transition">
                Explore Portal
              </button>
            </div>
            <div className="w-full lg:w-1/2 relative flex items-center justify-center bg-white"></div>
            <div className="absolute w-0 h-0 -bottom-5 -right-5 lg:w-158 lg:h-115 bg-[#5faf4b] rounded-tl-4xl overflow-hidden">
              <img
                className="w-full h-full object-cover"
                src="https://imgs.search.brave.com/jL1o1uCM_tGiu0DapvDo53cEZeUCrOQ-pTsvk_ScyvY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/ZHJpYmJibGUuY29t/L3VzZXJ1cGxvYWQv/ODI4MDA5My9maWxl/L29yaWdpbmFsLWU5/YjUyZjE0MTY2YjU0/Yjk1OGYyY2NmZjdk/MmUyMTJkLnBuZz9m/b3JtYXQ9d2VicCZy/ZXNpemU9NDAweDMw/MCZ2ZXJ0aWNhbD1j/ZW50ZXI"
                alt=""
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}