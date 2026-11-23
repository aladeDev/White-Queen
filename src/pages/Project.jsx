import React from "react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "GOB4Bill",
    image: "/project1.png",
  },
  {
    title: "Pheeky Hair Place",
    image: "/project2.png",
  },
  {
    title: "My Portfolio",
    image: "",
  },
];

const processes = [
  {
    number: "1",
    title: "Research",
    description:
      "I start by understanding the users, their needs, pain points, goals, and the problem we're trying to solve.",
  },
  {
    number: "4",
    title: "Wireframe",
    description:
      "I structure the experience by mapping out content, layouts, and user flows before focusing on visual details.",
  },
  {
    number: "2",
    title: "Define",
    description:
      "I turn research insights into a clear problem statement, identifying the key challenges and defining what the design needs to achieve.",
  },
  {
    number: "5",
    title: "Prototype",
    description:
      "I transform the ideas into interactive designs that bring the experience to life and allow key interactions to be explored.",
  },
  {
    number: "3",
    title: "Ideate",
    description:
      "I explore different possibilities through brainstorming, generating and evaluating ideas to find thoughtful solutions to the problem.",
  },
  {
    number: "6",
    title: "Test",
    description:
      "I put the design in front of real people, gather feedback, identify usability issues, and refine the experience based on what I learn.",
  },
];

const Project = () => {
  const containerVariants = {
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
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 28, scale: 0.98 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <div id="project" className="w-full overflow-hidden">
      {/* PROJECTS SECTION */}
      <section className="bg-[#1c1713] px-5 sm:px-8 md:px-12 lg:px-16 pt-10 pb-12">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.p
              variants={fadeUpVariants}
              className="text-[8px] tracking-[2px] text-white/30 uppercase mb-1"
            >
              THE HUMAN SIDE
            </motion.p>

            <motion.h2
              variants={fadeUpVariants}
              className="font-serif text-3xl sm:text-4xl text-[#f5f0e8] uppercase mb-5"
            >
              My Latest Project
            </motion.h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {projects.map((project, index) => (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 350, damping: 25 }}
                className="bg-[#f6f2ea] rounded-md overflow-hidden min-h-[240px] sm:min-h-[260px] group cursor-pointer shadow-md hover:shadow-xl hover:shadow-black/40 transition-shadow duration-300"
              >
                <div className="h-[145px] sm:h-[155px] overflow-hidden bg-[#d9d9d9] relative">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full bg-[#d9d9d9] flex items-center justify-center text-[10px] tracking-widest uppercase text-[#29231e]/40">
                      Preview Coming Soon
                    </div>
                  )}
                </div>

                <div className="p-5 flex items-center justify-between">
                  <h3 className="text-[12px] font-medium text-[#29231e] group-hover:text-[#1B4332] transition-colors">
                    {project.title}
                  </h3>
                  <span className="text-xs text-[#29231e]/40 group-hover:text-[#1B4332] group-hover:translate-x-1 transition-all duration-300">
                    →
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section
        id="services"
        className="bg-[#f7f4ed] px-5 sm:px-8 md:px-12 lg:px-16 py-16 sm:py-20"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mb-10 sm:mb-12"
          >
            <motion.h2
              variants={fadeUpVariants}
              className="font-serif text-2xl lg:text-3xl sm:text-4xl text-[#211c18] uppercase leading-tight"
            >
              The Process Behind The
            </motion.h2>

            <motion.h3
              variants={fadeUpVariants}
              className="font-serif italic text-2xl sm:text-3xl text-[#214d3d] uppercase leading-tight"
            >
              Pixels
            </motion.h3>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-7"
          >
            {processes.map((process) => (
              <motion.div
                key={process.number}
                variants={cardVariants}
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 350, damping: 25 }}
                className="group relative min-h-[95px] rounded-md border border-[#DED9CF] bg-transparent text-black hover:bg-[#1B4332] hover:border-[#1B4332] hover:text-white p-4 lg:p-5 transition-colors duration-300 shadow-sm hover:shadow-md"
              >
                <div className="absolute top-3 right-3 w-7 h-7 rounded-full flex items-center justify-center text-[14px] font-semibold bg-[#194b38] text-white group-hover:bg-white group-hover:text-[#1B4332] transition-colors duration-300">
                  {process.number}
                </div>

                <h3 className="text-[17px] font-semibold mb-3">
                  {process.title}
                </h3>

                <p className="text-[14px] leading-[1.4] max-w-[95%] text-black/80 group-hover:text-white/90 transition-colors duration-300">
                  {process.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Project;
