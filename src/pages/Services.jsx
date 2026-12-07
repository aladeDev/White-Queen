import React from "react";
import { motion } from "framer-motion";
import { FiPenTool, FiMonitor, FiFileText } from "react-icons/fi";
import { FaFigma } from "react-icons/fa6";

const Services = () => {
  const services = [
    {
      icon: <FaFigma />,
      title: "UI/UX design",
      description:
        "I design intuitive and engaging digital experiences that balance user needs, functionality, and visual clarity.",
    },
    {
      icon: <FiPenTool />,
      title: "Product/Graphics design",
      description:
        "I transform ideas into thoughtful digital products by combining user research, strategy, structure, and purposeful design.",
    },
    {
      icon: <FiMonitor />,
      title: "Web design",
      description:
        "I create modern, responsive websites that communicate clearly, look refined, and deliver seamless experiences across devices.",
    },
    {
      icon: <FiFileText />,
      title: "Quality Assurance Analyst",
      description:
        "I test digital products to identify issues, improve usability, and ensure every experience is functional, reliable, and ready for users.",
    },
  ];

  const principles = [
    {
      number: "01",
      title: "UNDERSTAND",
      description:
        "I start by understanding the problem before designing the solution. Research, empathy, and observation come before any wireframe or sketch.",
    },
    {
      number: "02",
      title: "SIMPLIFY",
      description:
        "I remove unnecessary complexity and create experiences people can navigate naturally. Clarity is a design decision, not an afterthought.",
    },
    {
      number: "03",
      title: "DETAILED",
      description:
        "The small things change everything. A refined transition, a considered spacing, a precisely weighted typeface — these are the moments that separate good from great.",
    },
    {
      number: "04",
      title: "VALIDATE",
      description:
        "I believe good design should be tested, questioned, and continuously improved. QA isn't separate from design — it's part of the craft.",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.08,
      },
    },
  };

  const fadeUpVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const lineDrawVariants = {
    hidden: { scaleX: 0 },
    visible: {
      scaleX: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      id="services"
      className="relative min-h-screen w-full bg-[#f7f4ed] text-[#211e1a] px-5  md:px-12 lg:px-16 py-10 md:py-12 overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mb-7"
        >
          <motion.h2
            variants={fadeUpVariants}
            className="font-serif text-3xl text-center lg:text-start lg:text-4xl tracking-tight uppercase"
          >
            MY SERVICES
          </motion.h2>

          <motion.p
            variants={fadeUpVariants}
            className="font-serif italic text-gray-500 text-[18px] text-center lg:text-start  lg:text-lg"
          >
            How I can help you build something great.
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{
                y: -5,
                backgroundColor: "rgba(255, 255, 255, 0.55)",
              }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className="group border border-[#e6e0d6] rounded-md p-4 sm:p-5 min-h-[150px] hover:border-[#456b5d] hover:shadow-md transition-colors duration-300"
            >
              <div className="w-10 h-10 rounded-full bg-[#204c3d] text-[#f7f4ed] flex items-center justify-center mb-3 text-xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                {service.icon}
              </div>

              <h3 className="text-[17px] lg:text-xl font-semibold mb-2 group-hover:text-[#204c3d] transition-colors">
                {service.title}
              </h3>

              <p className="text-[16px] leading-5 lg:text-[15px] lg:leading-5 text-black/80">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-16 md:mt-20 lg:mt-24">
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mb-8"
          >
            <h2 className="font-serif text-2xl text-center lg:text-start lg:text-4xl md:text-3xl leading-[1.4] uppercase tracking-tight max-w-3xl">
              GOOD DESIGN ISN'T JUST
              <br />
              BEAUTIFUL.
              <span className="italic font-normal text-[#456b5d]">
                IT SHOULD FEEL OBVIOUS.
              </span>
            </h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
          >
            {principles.map((item, index) => (
              <motion.div key={index} variants={cardVariants}>
                <div className="flex items-center gap-2 mb-3">
                  <span className="lg:text-[18px] tracking-widest text-[#456b5d] font-medium">
                    {item.number}
                  </span>

                  <motion.div
                    variants={lineDrawVariants}
                    style={{ originX: 0 }}
                    className="h-px flex-1 bg-gray-300"
                  />
                </div>

                <h3 className="text-xl font-bold mb-3 tracking-tight">
                  {item.title}
                </h3>

                <p className="text-[16px] lg:text-[15px] leading-5 text-gray-600">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Services;
