import React from "react";
import { motion } from "framer-motion";
import assets from "../assets/assets";

const AboutMe = () => {
  const leftColumnVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const fadeUpVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const skillContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06,
      },
    },
  };

  const skillBadgeVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 10 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const imageRevealVariants = {
    hidden: { opacity: 0, scale: 0.96, y: 30 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const factsContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.25,
      },
    },
  };

  const facts = [
    { label: "Based In", value: "Nigeria, West Africa" },
    { label: "Discipline", value: "UI/UX + Product Design" },
    { label: "Background", value: "Microbiology Graduate" },
    { label: "Identity", value: "Afrocentric Creative" },
  ];

  return (
    <section
      id="aboutme"
      className="min-h-screen w-full bg-[#F7F3EC99] flex justify-center items-center px-6 sm:px-12 lg:px-15 py-20 lg:py-25 overflow-hidden"
    >
      <div className="flex flex-col justify-center lg:flex-row gap-14 lg:gap-57 w-full max-w-6xl">
        {/* LEFT CONTENT */}
        <motion.div
          variants={leftColumnVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="flex flex-col"
        >
          <motion.p
            variants={fadeUpVariants}
            className="text-[10px] lg:text-[14px] tracking-[3px] mb-2 font-semibold uppercase text-[#1B4332]"
          >
            About Me
          </motion.p>

          <motion.h1
            variants={fadeUpVariants}
            className="font-serif text-4xl lg:text-6xl md:text-4xl uppercase leading-[0.98] tracking-tight text-[#1C1814]"
          >
            More Than A
            <br />
            Designer,
          </motion.h1>

          <motion.p
            variants={fadeUpVariants}
            className="font-serif italic text-3xl sm:text-4xl text-[#1B4332] mt-1"
          >
            I'm a problem solver.
          </motion.p>

          {/* Interactive Skill Tags */}
          <motion.div
            variants={skillContainerVariants}
            className="flex flex-wrap gap-2 mt-8 max-w-[430px]"
          >
            {[
              "UI/UX Design",
              "Product Thinking",
              "Quality Assurance",
              "Web Design",
              "Afrocentric Creative",
            ].map((skill, index) => (
              <motion.span
                key={index}
                variants={skillBadgeVariants}
                whileHover={{
                  y: -2,
                  borderColor: "#1B4332",
                  color: "#1B4332",
                  backgroundColor: "rgba(27, 67, 50, 0.05)",
                }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className="border border-[#DDD8CF] px-3 py-2 text-[10px] lg:text-[11px] uppercase tracking-wide text-[#6B6560] cursor-default transition-colors"
              >
                {skill}
              </motion.span>
            ))}
          </motion.div>

          <motion.p
            variants={fadeUpVariants}
            className="text-[#00000099] text-sm lg:text-base leading-[1.5] mt-9 max-w-[410px]"
          >
            I’m a multidisciplinary creative from Nigeria working at the
            intersection of design, technology, and human understanding. With a
            background in Microbiology, I bring curiosity, precision, and a
            research-driven mindset to every design decision. I create
            thoughtful digital experiences where empathy, functionality, and
            culture meet.
          </motion.p>
        </motion.div>

        {/* RIGHT CONTENT */}
        <div className="mx-auto lg:mx-0 w-full max-w-[435px]">
          {/* IMAGE WITH ENTRANCE & SUBTLE HOVER ZOOM */}
          <motion.div
            variants={imageRevealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="relative w-full"
          >
            <div className="aspect-[0.87] w-full overflow-hidden rounded-tl-[18px] rounded-tr-[60px] rounded-bl-[60px] rounded-br-[18px] shadow-sm">
              <motion.img
                src={assets.whiteQ}
                alt="About me portrait"
                initial={{ scale: 1.08 }}
                whileInView={{ scale: 1 }}
                whileHover={{ scale: 1.03 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </motion.div>

          {/* STAGGERED INFO GRID */}
          <motion.div
            variants={factsContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-2 gap-x-6 gap-y-3 max-w-[382px] ml-auto mt-12"
          >
            {facts.map((fact, index) => (
              <motion.div
                key={index}
                variants={fadeUpVariants}
                className="border-b border-[#DED9CF] pb-3"
              >
                <p className="text-[9px] uppercase tracking-[1.5px] text-[#99938B] mb-1">
                  {fact.label}
                </p>
                <h3 className="text-xs sm:text-sm text-[#25221F]">
                  {fact.value}
                </h3>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
