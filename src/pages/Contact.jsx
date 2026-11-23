
import React from "react";
import { FaPhone, FaEnvelope, FaLocationDot } from "react-icons/fa6";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { motion } from "framer-motion";


const contactSchema = yup.object({
  firstName: yup
    .string()
    .trim()
    .required("First name is required"),

  lastName: yup
    .string()
    .trim()
    .required("Last name is required"),

  email: yup
    .string()
    .trim()
    .email("Enter a valid email address")
    .required("Email address is required"),

  service: yup
    .string()
    .required("Please select a service"),

  message: yup
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .required("Please enter your message"),
});

// Animation variants
const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const Contact = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(contactSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      service: "",
      message: "",
    },
  });

  const onSubmit = (data) => {
    console.log("Contact Form Data:", data);

    // Connect your backend or email service here.
    // The form is validated, but this does not send an email yet.

    reset();
  };

  const inputStyle =
    "w-full h-[42px] px-3 rounded-md bg-[#234D3D] border border-[#315746] text-white text-xs placeholder:text-[#F5F1E9] outline-none focus:border-[#91A69A] transition duration-300";

  const errorStyle = "text-red-300 text-xs mt-1";

  return (
    <section
      id="contact"
      className="w-full bg-[#194333] px-5 py-16 md:px-12 md:py-20 lg:px-15 lg:py-10 overflow-hidden"
    >
      <div className="mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-1 items-start">

        {/* LEFT CONTENT */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="w-full"
        >
          <motion.h2
            variants={fadeUp}
            className="text-center lg:text-start uppercase text-[#F5F1E9] text-2xl lg:text-[43px] leading-[1.3] tracking-tight max-w-md"
          >
            LET'S CREATE SOMETHING MEANINGFUL.
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-white text-center lg:text-start text-[15px] leading-[1.6] mt-3 max-w-[340px] mx-auto lg:mx-0"
          >
            Have a project, opportunity or idea in mind? I'd love to hear about
            it. I'm open to full-time roles, freelance collaborations and
            conversations about design, product and building meaningful things.
          </motion.p>

          <motion.div
            variants={staggerContainer}
            className="flex flex-col gap-4 mt-8"
          >
            {/* PHONE */}
            <motion.div
              variants={fadeUp}
              className="flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-[#F5F1E9] flex items-center justify-center shrink-0">
                <FaPhone className="text-[#194333] text-sm" />
              </div>

              <div>
                <p className="text-[#91A69A] text-[14px] uppercase">
                  PHONE
                </p>
                <p className="text-[#F5F1E9] text-[15px]">
                  +2348118785193
                </p>
              </div>
            </motion.div>

            {/* EMAIL */}
            <motion.div
              variants={fadeUp}
              className="flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-[#F5F1E9] flex items-center justify-center shrink-0">
                <FaEnvelope className="text-[#194333] text-sm" />
              </div>

              <div>
                <p className="text-[#91A69A] text-[14px] uppercase">
                  EMAIL
                </p>
                <p className="text-[#F5F1E9] text-[15px] break-all">
                  whitequeenprecious1@gmail.com
                </p>
              </div>
            </motion.div>

            {/* ADDRESS */}
            <motion.div
              variants={fadeUp}
              className="flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-[#F5F1E9] flex items-center justify-center shrink-0">
                <FaLocationDot className="text-[#194333] text-sm" />
              </div>

              <div>
                <p className="text-[#91A69A] text-[14px] uppercase">
                  ADDRESS
                </p>
                <p className="text-[#F5F1E9] text-[15px]">
                  Your Location
                </p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* RIGHT FORM */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full bg-[#1B4535] border border-[#315746] rounded-md p-6 sm:p-8 md:p-9"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-10">
            <h3 className="text-[#F5F1E9] text-base font-medium">
              Start a project
            </h3>

            <p className="text-[#91A69A] text-[13px]">
              Typically replies within 24 hours
            </p>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="flex flex-col gap-6"
          >
            {/* FIRST AND LAST NAME */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <input
                  type="text"
                  placeholder="Your first name"
                  {...register("firstName")}
                  className={`${inputStyle} ${
                    errors.firstName ? "border-red-400" : ""
                  }`}
                />

                {errors.firstName && (
                  <p className={errorStyle}>
                    {errors.firstName.message}
                  </p>
                )}
              </div>

              <div>
                <input
                  type="text"
                  placeholder="Your last name"
                  {...register("lastName")}
                  className={`${inputStyle} ${
                    errors.lastName ? "border-red-400" : ""
                  }`}
                />

                {errors.lastName && (
                  <p className={errorStyle}>
                    {errors.lastName.message}
                  </p>
                )}
              </div>
            </div>

            {/* EMAIL */}
            <div>
              <input
                type="email"
                placeholder="you@company.com"
                {...register("email")}
                className={`${inputStyle} ${
                  errors.email ? "border-red-400" : ""
                }`}
              />

              {errors.email && (
                <p className={errorStyle}>
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* SERVICE */}
            <div>
              <select
                {...register("service")}
                className={`${inputStyle} ${
                  errors.service ? "border-red-400" : ""
                }`}
              >
                <option value="" disabled>
                  Select a service
                </option>

                <option value="web-design">Web Design</option>
                <option value="web-development">Web Development</option>
                <option value="ui-ux">UI/UX Design</option>
                <option value="branding">Branding</option>
                <option value="other">Other</option>
              </select>

              {errors.service && (
                <p className={errorStyle}>
                  {errors.service.message}
                </p>
              )}
            </div>

            {/* MESSAGE */}
            <div>
              <textarea
                rows={4}
                placeholder="A few details about your goals, timeline, and project..."
                {...register("message")}
                className={`w-full min-h-[100px] px-3 py-3 rounded-lg bg-[#234D3D] border border-[#315746] text-white text-xs placeholder:text-[#F5F1E9] outline-none resize-none focus:border-[#91A69A] transition ${
                  errors.message ? "border-red-400" : ""
                }`}
              />

              {errors.message && (
                <p className={errorStyle}>
                  {errors.message.message}
                </p>
              )}
            </div>

            {/* SUBMIT BUTTON */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.2 }}
              className="w-full h-11 rounded-md bg-[#F5F1E9] text-[#194333] text-[18px] font-semibold hover:bg-white transition duration-300"
            >
              Send message
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
