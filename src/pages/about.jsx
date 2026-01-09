import { IconAward, IconHeart, IconTarget } from "@tabler/icons-react";
import { motion } from "framer-motion";
import Footbar from "../components/footbar";
import { useEffect } from "react";

export default function About() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div className="bg-white w-full h-auto pt-6 lg:pt-0">
      {/* Hero Section with Animation */}
      <div
        style={{
          backgroundImage: "url('/assets/aboutimg.png')",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          backgroundSize: "cover",
          backgroundAttachment: "fixed",
        }}
        className="relative place-self-center w-full lg:w-full h-screen lg:h-screen mb-1 lg:mb-10"
      >
        <div className="bg-[#000000b0] w-full h-screen lg:w-full lg:h-screen absolute top-0 left-0 z-11"></div>

        <div className="absolute top-0 lg:bottom-0 flex flex-col-reverse lg:flex-row p-6 lg:p-23 z-12">
          <div className="w-full h-auto p-4 flex flex-col justify-center lg:pt-28">
            <h2 className="text-2xl lg:text-5xl font-semibold mb-0.5 lg:mb-2 text-[#ffffff]">
              Our{" "}
              <span className="bg-linear-to-r from-emerald-500 to-emerald-600 bg-clip-text text-transparent">
                Story
              </span>
            </h2>
            <p className="mx-auto text-xs lg:text-lg text-[#ffffff] lg:line-clamp-none lg:leading-relaxed">
              Finanxer was born from frustration.<br /><br />

              We saw Indian small businesses struggling with outdated, complex billing and endless manual khata.<br />
              Tools meant to help were only creating stress and slowing growth.<br /><br />

              Big software ignored them. We didn’t.<br /><br />

              We listened to real shopkeepers & entrepreneurs, then built exactly what they needed:<br /><br />

              • Dead simple to use<br />
              • Smart AI for Indian GST & UPI<br />
              • Powerful yet easy<br />
              • Fair pricing<br /><br />

              Today Finanxer is your true partner — giving you time, clarity, and confidence to grow.
            </p>
          </div>

          <div className="w-full h-full flex items-center p-4 py-11 pl-24 lg:pt-20 lg:pl-40">
            <div
              style={{
                backgroundImage:
                  "url('https://img.freepik.com/free-photo/spreadsheet-document-information-financial-startup-concept_53876-123758.jpg?semt=ais_hybrid&w=740&q=80')",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center",
                backgroundSize: "cover",
              }}
              className="relative text-white h-48 w-48 lg:w-112 lg:h-112 rounded-4xl border"
            >
              <div
                style={{
                  backgroundImage:
                    "url('https://img.freepik.com/premium-vector/flat-3d-isometric-office-objects-concept-laptop-notepad-coffee-cup-calculator-coins-checklist-vector-illustration_18660-5011.jpg?semt=ais_hybrid&w=740&q=80')",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "center",
                  backgroundSize: "cover",
                }}
                className="absolute z-0 top-20 right-26 lg:top-60 lg:right-60 w-38 lg:w-68 h-38 lg:h-68 bg-amber-300 rounded-full border-4 lg:border-10 border-[#000]"
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Mission / Vision / Values Cards */}
      <div className="px-5 py-12 lg:py-16 w-full">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {[
            {
              icon: <IconTarget className="w-12 h-12 text-emerald-500 " />,
              title: "Our Mission",
              desc: "Gently guide micro-businesses from traditional ways to a strong digital foundation for easy, data-driven growth.",
            },
            {
              icon: <IconAward className="w-12 h-12  text-emerald-500" />,
              title: "Our Vision",
              desc: "Empower micro-businesses to seamlessly transition from traditional accounting to the new era of AI-powered financial clarity.",
            },
            {
              icon: <IconHeart className="w-12 h-12 text-emerald-500" />,
              title: "Our Values",
              desc: "Innovation, empowerment, reliability, customer-centricity, and transparency guide everything we do.",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-white border border-gray-200 rounded-xl p-6 lg:p-7 text-center flex flex-col items-center"
            >
              {item.icon}

              <h3 className="mt-4 mb-3 text-xl lg:text-2xl font-semibold text-gray-800">
                {item.title}
              </h3>

              <p className="text-gray-600 text-sm lg:text-base leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Meet Our Team Section */}
      <div className="w-full px-8 lg:px-20 xl:px-60 h-auto p-10">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center"
        >
          <h1 className="text-center text-3xl lg:text-5xl font-bold text-gray-900 mb-3">
            Meet Our <span className="bg-linear-to-r from-emerald-500 to-emerald-600 bg-clip-text text-transparent">Team</span> 
          </h1>
          <p className="text-center text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto">
            The passionate individuals behind Finanxer's success
          </p>
        </motion.div>

        <div className="w-full h-110 lg:my-8 grid grid-cols-2 lg:grid-cols-4 gap-7 lg:gap-10 p-2 py-14 lg:p-10">
          {[
            {
              img: "/assets/anas.png",
              name: "Mohammed Anas",
              role: "COO & Co-Founder",
            },
            {
              img: "/assets/hijas.png",
              name: "Hijas Ansif",
              role: "CEO & Co-Founder",
            },
            {
              img: "/assets/zakkiya.png",
              name: "Fathima Zakkiyya",
              role: "CFO & Co-Founder",
            },
            {
              img: "/assets/afnan.png",
              name: "Mohammed Afnan",
              role: "CGO & Co-Founder",
            },
          ].map((member, index) => (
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
              className="lg:px-0 content-end"
            >
              <div
                style={{ backgroundImage: "url('/assets/fbg.jpeg')" }}
                className="bg-[#72c45e] bg-cover rounded-t-full w-full  h-34 lg:h-60 relative "
              >
                <img
                  className="absolute bottom-0 w-auto h-42 lg:h-70 object-cover left-1/2 -translate-x-1/2"
                  src={member.img}
                  alt={member.name}
                />
              </div>
              <div className="w-full h-10">
                <h3 className="text-center text-xs lg:text-lg font-medium lg:font-semibold uppercase">
                  {member.name}
                </h3>
                <p className="text-center font-light text-[8px] lg:text-sm leading-0.5">
                  {member.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <Footbar />
    </div>
  );
}
