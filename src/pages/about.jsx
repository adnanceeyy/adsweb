import { IconAward, IconHeart, IconTarget } from "@tabler/icons-react";
import { motion } from "framer-motion";
import Footbar from "../components/footbar";

export default function About() {
  return (
    <div className="bg-white w-full h-auto pt-12 md:pt-0">
      {/* Hero Section with Animation */}
      <div
        
        className="w-full h-auto relative"
      >
        <div className="thebg bg-[#000000b7] w-full h-48 md:w-full md:h-screen absolute top-0 left-0 z-11"></div>
        <img
          className="relative place-self-center w-full md:w-full h-auto md:h-screen mb-1 md:mb-10"
          src="/src/assets/aboutimg.png"
          alt="About Finanxer"
        />
        <div className="texts absolute top-0 md:bottom-0 w-full h-auto px-8 py-1 md:py-50 md:pt-70 md:px-50 z-12">
          <h2 className="text-sm md:text-5xl font-semibold mb-0.5 md:mb-2 text-[#ffffff]">
            Our Story
          </h2>
          <p className="mx-auto text-[10px] md:text-xl text-[#ffffff] line-clamp-10 md:line-clamp-none md:leading-relaxed text-justify">
            Finanxer was created with a deep understanding that managing
            finances is one of the biggest challenges faced by small and growing
            businesses. Too often, entrepreneurs are forced to rely on outdated
            tools, confusing software, or manual processes that consume valuable
            time and create unnecessary stress. These challenges don’t just slow
            businesses down—they impact confidence, decision-making, and
            long-term growth. At Finanxer, we recognized that this problem goes
            far beyond numbers and spreadsheets. It is about people trying to
            build something meaningful while being held back by systems that
            were never designed for them. By spending time with micro-business
            owners and independent entrepreneurs, we gained first-hand insight
            into their daily struggles and unmet needs. Guided by these
            insights, Finanxer was designed to make financial management simple,
            intelligent, and accessible. We combined advanced AI capabilities
            with a clean, intuitive interface that anyone can use—regardless of
            accounting experience. Every feature is built to remove friction,
            automate repetitive tasks, and deliver clarity where it matters
            most. From invoicing and expense tracking to real-time reporting and
            smart alerts, Finanxer works quietly in the background, ensuring
            accuracy and consistency while saving countless hours. Instead of
            reacting to financial problems, business owners can now anticipate
            challenges, identify opportunities, and make confident decisions
            backed by clear insights. Today, Finanxer stands as more than just
            an accounting platform—it is a trusted financial partner. As
            businesses evolve, Finanxer evolves with them, learning from
            patterns and adapting to changing needs. Our mission is to empower
            entrepreneurs with confidence, control, and peace of mind, allowing
            them to focus on growth rather than paperwork. By removing financial
            complexity and replacing it with clarity, Finanxer helps build
            stronger businesses and a more resilient economy. We believe that
            when entrepreneurs are supported with the right tools, they don’t
            just survive—they thrive.
          </p>
        </div>
      </div>

      {/* Mission / Vision / Values Cards */}
      <div className="px-8 md:px-75 w-full h-auto grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-10 px-5 p-20 md:p-20">
        {[
          {
            icon: <IconTarget className="w-15 text-[#56cb99] h-15 md:w-22 md:h-22" />,
            title: "Our Mission",
            desc: "Gently guide every micro-business from the ground up, transforming traditional practices into a digital foundation for effortless, data-driven growth.",
          },
          {
            icon: <IconAward className="w-15 text-[#56cb99] h-15 md:w-22 md:h-22" />,
            title: "Our Vision",
            desc: "Empower micro-businesses to seamlessly transition from traditional accounting to the new era of AI-powered financial clarity.",
          },
          {
            icon: <IconHeart className="w-15 text-[#56cb99] h-15 md:w-22 md:h-22" />,
            title: "Our Values",
            desc: "Innovation, empowerment, reliability, customer-centricity, and transparency guide everything we do.",
          },
        ].map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
              duration: 0.7,
              delay: index * 0.2,
              ease: "easeOut",
            }}
            className="bg-white gap-2 border-2 border-gray-300 h-60 md:h-80 rounded-2xl md:rounded-4xl flex flex-col items-center justify-center p-4 md:p-10"
          >
            {item.icon}
            <h3 className="text-2xl md:text-3xl font-semibold text-[#0e527f]">
              {item.title}
            </h3>
            <p className="text-xs md:text-base text-center">
              {item.desc}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Meet Our Team Section */}
      <div className="w-full px-8 md:px-60 h-auto p-10">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center"
        >
          <h1 className="text-center text-3xl md:text-5xl font-bold text-gray-900 mb-3">
            Meet Our Team
          </h1>
          <p className="text-center text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            The passionate individuals behind Finanxer's success
          </p>
        </motion.div>

        <div className="w-full h-110 md:my-15 grid grid-cols-2 md:grid-cols-4 gap-7 md:gap-10 p-2 py-14 md:p-10">
          {[
            { img: "src/assets/anas.png", name: "Mohammed Anas", role: "COO & Co-Founder" },
            { img: "src/assets/hijas.png", name: "Hijas Ansif", role: "CEO & Co-Founder" },
            { img: "src/assets/zakkiya.png", name: "Fathima Zakkiyya", role: "CFO & Co-Founder" },
            { img: "src/assets/afnan.png", name: "Mohammed Afnan", role: "CGO & Co-Founder" },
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
              className="md:px-7 content-end"
            >
              <div className="bg-[#70f5bb] rounded-t-full w-full h-34 md:h-64 relative">
                <img
                  className="absolute bottom-0 w-auto h-42 md:h-79 object-cover left-1/2 -translate-x-1/2"
                  src={member.img}
                  alt={member.name}
                />
              </div>
              <div className="w-full h-10">
                <h3 className="text-center text-sm md:text-lg font-medium md:font-semibold uppercase">
                  {member.name}
                </h3>
                <p className="text-center font-light text-[10px] md:text-sm leading-0.5">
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