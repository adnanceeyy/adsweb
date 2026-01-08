import { IconAward, IconHeart, IconTarget } from "@tabler/icons-react";
import { motion } from "framer-motion";
import Footbar from "../components/footbar";

export default function About() {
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
              <span className="bg-gradient-to-r from-emerald-500 to-emerald-600 bg-clip-text text-transparent">
                Story
              </span>
            </h2>
            <p className="mx-auto text-xs lg:text-xl text-[#ffffff]  lg:line-clamp-none lg:leading-relaxed text-justify">
              Finanxer was born from a simple frustration. We saw countless
              businesses—the backbone of our economy—wrestling with outdated,
              complex billing systems and manual accounting methods. Instead of
              empowering growth, these tools were holding entrepreneurs back,
              causing stress and hindering progress. We realized this wasn't
              just a technical problem; it was a human one, largely ignored by
              established software companies focused on larger enterprises. We
              spent time with micro-business owners, listened to their
              struggles, and understood their unique needs. That's when a new
              vision took shape: to create a powerful yet effortless accounting
              solution. We integrated the precision of AI with the simplicity
              every entrepreneur needs, building a platform that not only tracks
              finances but also fuels a business's growth. Today, Finanxer is
              more than just software. It’s a partner designed to free business
              owners from the old way of doing things and guide them into a
              future of clear, confident, and simplified financial management.
            </p>
          </div>
          <div className="w-full h-auto p-4 py-11 pl-24 lg:pt-42 lg:pl-60">
            <div
              style={{
                backgroundImage:
                  "url('https://imgs.search.brave.com/WD56XFSSxtlOBYTkFLX5PtuvKlyR3Nc6BXKTJ4bUIKs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMDcv/Mzg5Lzg0NC9zbWFs/bC9zdHJhdGVneS1h/bmFseXNpcy1jb25j/ZXB0LWJ1c2luZXNz/bWFuLXdvcmtpbmct/ZmluYW5jaWFsLW1h/bmFnZXItcmVzZWFy/Y2hpbmctcHJvY2Vz/cy1hY2NvdW50aW5n/LWNhbGN1bGF0ZS1h/bmFseXNlLW1hcmtl/dC1ncmFwaC1kYXRh/LXN0b2NrLWluZm9y/bWF0aW9uLXJldmll/dy1vbi10aGUtdGFi/bGUtaW4tb2ZmaWNl/LWZyZWUtcGhvdG8u/anBn')",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center",
                backgroundSize: "cover",
              }}
              className="relative text-white h-48 w-48 lg:w-125 lg:h-125 rounded-4xl border"
            >
              <div
                style={{
                  backgroundImage:
                    "url('https://imgs.search.brave.com/GWgO9Wi4w-Ta-Y3pz7bNE2pOcc5y8smGM61N9CA3H6g/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNzAv/MjAzLzQyNi9zbWFs/bC9idXNpbmVzcy1m/aW5hbmNlLWFuZC1h/Y2NvdW50aW5nLWNv/bmNlcHRzLXBob3Rv/LmpwZWc')",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "center",
                  backgroundSize: "cover",
                }}
                className="absolute z-0 top-20 right-26 lg:top-60 lg:right-60 w-38 lg:w-96 h-38 lg:h-96 bg-amber-300 rounded-full border-4 lg:border-16 border-[#000]"
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Mission / Vision / Values Cards */}
      <div className="px-8 lg:px-75 w-full h-auto grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-10 px-5 p-20 lg:p-20">
        {[
          {
            icon: (
              <IconTarget className="w-15 text-[#5faf4b] h-15 lg:w-22 lg:h-22" />
            ),
            title: "Our Mission",
            desc: "Gently guide every micro-business from the ground up, transforming traditional practices into a digital foundation for effortless, data-driven growth.",
          },
          {
            icon: (
              <IconAward className="w-15 text-[#5faf4b] h-15 lg:w-22 lg:h-22" />
            ),
            title: "Our Vision",
            desc: "Empower micro-businesses to seamlessly transition from traditional accounting to the new era of AI-powered financial clarity.",
          },
          {
            icon: (
              <IconHeart className="w-15 text-[#5faf4b] h-15 lg:w-22 lg:h-22" />
            ),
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
            className="bg-white gap-2 border-2 border-gray-300 h-60 lg:h-80 rounded-2xl lg:rounded-4xl flex flex-col items-center justify-center p-4 lg:p-10"
          >
            {item.icon}
            <h3 className="text-2xl lg:text-3xl font-semibold text-[#0e527f]">
              {item.title}
            </h3>
            <p className="text-xs line-clamp-3 lg:text-base text-center">
              {item.desc}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Meet Our Team Section */}
      <div className="w-full px-8 lg:px-60 h-auto p-10">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center"
        >
          <h1 className="text-center text-3xl lg:text-5xl font-bold text-gray-900 mb-3">
            Meet Our Team
          </h1>
          <p className="text-center text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto">
            The passionate individuals behind Finanxer's success
          </p>
        </motion.div>

        <div className="w-full h-110 lg:my-15 grid grid-cols-2 lg:grid-cols-4 gap-7 lg:gap-10 p-2 py-14 lg:p-10">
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
              className="lg:px-7 content-end"
            >
              <div
                style={{ backgroundImage: "url('/assets/fbg.jpeg')" }}
                className="bg-[#72c45e] bg-cover rounded-t-full w-full h-34 lg:h-64 relative"
              >
                <img
                  className="absolute bottom-0 w-auto h-42 lg:h-79 object-cover left-1/2 -translate-x-1/2"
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
