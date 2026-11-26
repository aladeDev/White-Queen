import React, { useState, useEffect } from "react";
import { FaPhone, FaEnvelope, FaLocationDot } from "react-icons/fa6";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

const contactSchema = yup.object({
  firstName: yup.string().trim().required("First name is required"),
  lastName: yup.string().trim().required("Last name is required"),
  email: yup
    .string()
    .trim()
    .email("Enter a valid email address")
    .required("Email address is required"),
  service: yup.string().required("Please select a service"),
  message: yup
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .required("Please enter your message"),
});

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const contactItems = [
  {
    icon: <FaPhone />,
    label: "PHONE",
    value: "+234 811 878 5193",
    link: "https://wa.me/2348118785193",
  },
  {
    icon: <FaEnvelope />,
    label: "EMAIL",
    value: "whitequeenprecious1@gmail.com",
    link: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      "whitequeenprecious1@gmail.com",
    )}`,
  },
  {
    icon: <FaLocationDot />,
    label: "ADDRESS",
    value: "No 33,Olorunlowu street, Obantoko, Abeokuta Ogun-state.",
    link: `https://maps.app.goo.gl/AKKPRo6DrVNYkUQt5=${encodeURIComponent(
      "Your Location",
    )}`,
  },
];

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const Contact = () => {
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState(null);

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

  const onSubmit = async (data) => {
    setIsSending(true);
    setStatus(null);

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: `${data.firstName} ${data.lastName}`,
          from_email: data.email,
          service: data.service,
          message: data.message,
        },
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        },
      );

      setStatus({
        type: "success",
        message: "Your message has been sent successfully!",
      });

      reset();
    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus({
        type: "error",
        message: "Your message could not be sent. Please try again.",
      });
    } finally {
      setIsSending(false);
    }
  };

  useEffect(() => {
    if (!status) return;

    const timer = setTimeout(() => {
      setStatus(null);
    }, 2000);

    return () => clearTimeout(timer);
  }, [status]);

  const inputStyle =
    "w-full h-[42px] px-3 rounded-md bg-[#234D3D] border border-[#315746] text-white text-xs placeholder:text-[#F5F1E9] outline-none focus:border-[#91A69A] transition duration-300";

  const errorStyle = "text-red-300 text-xs mt-1";

  return (
    <section
      id="contact"
      className="w-full bg-[#194333] px-5 py-16 md:px-12 md:py-20 lg:px-15 lg:py-10 overflow-hidden"
    >
      <div className="mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-1 items-start">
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
            {contactItems.map((item, index) => (
              <motion.a
                key={index}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                variants={fadeUp}
                className="flex items-center gap-3 p-3 rounded-md  shadow-sm border border-transparent hover:border-white/30 hover:shadow hover:cursor-pointer transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-full bg-[#F5F1E9] flex items-center justify-center shrink-0 text-[#194333] text-sm">
                  {item.icon}
                </div>

                <div>
                  <p className="text-[#91A69A] text-[14px] uppercase">
                    {item.label}
                  </p>

                  <p className="text-[#F5F1E9] text-[15px] break-all">
                    {item.value}
                  </p>
                </div>
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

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
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <input
                  type="text"
                  placeholder="Your first name"
                  {...register("firstName")}
                  className={`${inputStyle} ${
                    errors.firstName ? "border-red-500" : ""
                  }`}
                />

                {errors.firstName && (
                  <p className={errorStyle}>{errors.firstName.message}</p>
                )}
              </div>

              <div>
                <input
                  type="text"
                  placeholder="Your last name"
                  {...register("lastName")}
                  className={`${inputStyle} ${
                    errors.lastName ? "border-red-500" : ""
                  }`}
                />

                {errors.lastName && (
                  <p className={errorStyle}>{errors.lastName.message}</p>
                )}
              </div>
            </div>

            <div>
              <input
                type="email"
                placeholder="you@company.com"
                {...register("email")}
                className={`${inputStyle} ${
                  errors.email ? "border-red-500" : ""
                }`}
              />

              {errors.email && (
                <p className={errorStyle}>{errors.email.message}</p>
              )}
            </div>

            <div>
              <select
                {...register("service")}
                className={`${inputStyle} ${
                  errors.service ? "border-red-500" : ""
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
                <p className={errorStyle}>{errors.service.message}</p>
              )}
            </div>

            <div>
              <textarea
                rows={4}
                placeholder="A few details about your goals, timeline, and project..."
                {...register("message")}
                className={`w-full min-h-[100px] px-3 py-3 rounded-lg bg-[#234D3D] border border-[#315746] text-white text-xs placeholder:text-[#F5F1E9] outline-none resize-none focus:border-[#91A69A] transition ${
                  errors.message ? "border-red-500" : ""
                }`}
              />

              {errors.message && (
                <p className={errorStyle}>{errors.message.message}</p>
              )}
            </div>

            {status && (
              <div
                role="status"
                aria-live="polite"
                className="fixed bottom-5 right-5 z-50 flex w-fit max-w-[calc(100vw-40px)] items-center gap-2.5 rounded-lg bg-white px-4 py-3 shadow-lg"
              >
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${
                    status.type === "success" ? "bg-[#171717]" : "bg-red-500"
                  }`}
                >
                  {status.type === "success" ? "✓" : "!"}
                </span>

                <p className="text-sm font-medium text-gray-800">
                  {status.message}
                </p>
              </div>
            )}

            <motion.button
              type="submit"
              disabled={isSending}
              whileHover={{ scale: isSending ? 1 : 1.02 }}
              whileTap={{ scale: isSending ? 1 : 0.97 }}
              transition={{ duration: 0.2 }}
              className="w-full h-11 rounded-md bg-[#F5F1E9] text-[#194333] text-[18px] font-semibold hover:bg-white transition duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSending ? "Sending..." : "Send message"}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
