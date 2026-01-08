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
          start: "top 10%",
          end: "+=1000",
          pin: true,
          scrub: 2,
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
        className="body pb-20 lg:pb-30 py-10 lg:py-20 px-3 lg:px-60 w-full h-[90vh] bg-white relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto relative h-full">
          {/* Card 1 */}
          <div className="card1 w-full max-w-7xl h-120 absolute inset-0 bg-[#ffffff] border border-gray-200 rounded-3xl flex flex-col lg:flex-row overflow-hidden shadow-lg translate-y-0">
            <div className="w-full h-full lg:w-1/2 p-5 lg:p-8 lg:pr-24 flex flex-col justify-center text-[#093653] bg-white">
              <IconFileInvoice
                className="bg-[#b2cb56] p-3 rounded-full mb-3 text-white w-20 h-20"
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
            <div className="absolute -bottom-5 -right-5 lg:w-158 lg:h-115 bg-[#5faf4b] rounded-tl-4xl opacity-70  overflow-hidden">
              <img
                className="w-full h-full bg-cover"
                src="https://imgs.search.brave.com/AaJWzEOHkmJdTLG_4zVwIGt9F4NZJGFoG_1OBBQ3Rxk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTQ1/NDUzMTgwNC9waG90/by9idXNpbmVzc21h/bi1oYW4kLWhvbGRp/bmctdGFibGV0LXRo/ZW4tbGFuZC10cmVl/cy1hbmQtdGFsbC1i/dWlsZGluZ3Mtb24t/aXQtc2VsbGluZy1y/ZWFsLWVzdGF0ZS53/ZWJwP2E9MSZiPTEm/cz02MTJ4NjEyJnc9/MCZrPTIwJmM9Y1F5/bmpKcS1ma092NTIt/N29zMEhkWmE1bFRl/bFFzTGRJQWExYXNx/YXJGVT0"
                alt=""
              />
            </div>
          </div>

          {/* Card 2 */}
          <div className="card2 w-full max-w-7xl h-120 absolute inset-0 bg-[#ffffff] border border-gray-200 rounded-3xl flex flex-col lg:flex-row overflow-hidden shadow-lg translate-y-160">  {/* Reduced from 180 */}
            <div className="w-full h-full lg:w-1/2 p-5 lg:p-8 lg:pr-24 flex flex-col justify-center text-[#093653] bg-white">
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
            <div className="absolute -bottom-5 -right-5 lg:w-158 lg:h-115 bg-[#5faf4b] rounded-tl-4xl opacity-70  overflow-hidden">
              <img
                className="w-full h-full bg-cover"
                src="https://imgs.search.brave.com/BZKRO_BT8Z1ZCYRsK1eZjUkdlsIWIG9nN9P66y7P29g/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMjIy/NTMyODM4MC9waG90/by9zdWJzY3JpcHRp/b24tcGxhbi1wcmlj/aW5nLWZvci1lZHVj/YXRpb24tYW5kLWJ1/c2luZXNzLXN1YnNj/cmlwdGlvbi1wbGFu/LW9mZmVycy1leGNs/dXNpdmUuanBnP3M9/NjEyeDYxMiZ3PTAm/az0yMCZjPWFhN3p2/Zy1oNHpFOHRMcXdY/WlpKbDNGWGFYRzNf/dERhR1FMVmVvYUpa/cEU9"
                alt=""
              />
            </div>
          </div>

          {/* Card 3 */}
          <div className="card3 w-full max-w-7xl h-120 absolute inset-0 bg-[#ffffff] border border-gray-200 rounded-3xl flex flex-col lg:flex-row overflow-hidden shadow-lg translate-y-192">  {/* Reduced + consistent spacing */}
            <div className="w-full h-full lg:w-1/2 p-5 lg:p-8 lg:pr-24 flex flex-col justify-center text-[#093653] bg-white">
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
            <div className="absolute -bottom-5 -right-5 lg:w-158 lg:h-115 bg-[#5faf4b] rounded-tl-4xl opacity-70  overflow-hidden">
              <img
                className="w-full h-full bg-cover"
                src="https://imgs.search.brave.com/7TiigmEAoguzxt1PmzbADiePGwQo2rmK_OoHnFeTTws/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMjQv/ODY4LzcwMC9zbWFs/bC93b3JraW5nLWRh/dGEtYW5hbHl0aWNz/LWFuZC1kYXRhLW1h/bmFnZW1lbnQtc3lz/dGVtcy1hbmQtbWV0/cmljcy1jb25uZWN0/ZWQtdG8tY29ycG9y/YXRlLXN0cmF0ZWd5/LWRhdGFiYXNlLWZv/ci1maW5hbmNlLWlu/dGVsbGlnZW5jZS1i/dXNpbmVzcy1hbmFs/eXRpY3Mtd2l0aC1r/ZXktcGVyZm9ybWFu/Y2UtaW5kaWNhdG9y/cy1zb2NpYWwtbmV0/d29yay1waG90by5q/cGc"
                alt=""
              />
            </div>
          </div>

          {/* Card 4 */}
          <div className="card4 w-full max-w-7xl h-120 absolute inset-0 bg-[#ffffff] border border-gray-200 rounded-3xl flex flex-col lg:flex-row overflow-hidden shadow-lg translate-y-200">  {/* Reduced + consistent spacing */}
            <div className="w-full h-full lg:w-1/2 p-5 lg:p-8 lg:pr-24 flex flex-col justify-center text-[#093653] bg-white">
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
            <div className="absolute -bottom-5 -right-5 lg:w-158 lg:h-115 bg-[#5faf4b] rounded-tl-4xl opacity-70  overflow-hidden">
              <img
                className="w-full h-full bg-cover"
                src="https://imgs.search.brave.com/sjf0hC1FUmYY8cGIwjfIgfREArU7m9xrlqpnX9ysGIM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9taXIt/czMtY2RuLWNmLmJl/aGFuY2UubmV0L3By/b2plY3RzLzQwNC80/YjA2NGYyMzEyNzE2/MjMuWTNKdmNDdzRN/RGdzTmpNeUxEQXNN/QS5wbmc"
                alt=""
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}