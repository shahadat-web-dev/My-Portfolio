"use client";

import { FaLocationArrow } from "react-icons/fa6";
import { useState } from "react";

import { socialMedia } from "@/data";
import MagicButton from "./MagicButton";

const Footer = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <footer className="w-full pt-20 pb-10" id="contact">
      {/* background grid */}
      <div className="w-full absolute left-0 -bottom-72 min-h-96">
        <img
          src="/footer-grid.svg"
          alt="grid"
          className="w-full h-full opacity-50 "
        />
      </div>

      <div className="flex flex-col items-center">
        <h1 className="heading lg:max-w-[45vw]">
          Ready to take <span className="text-purple">your</span> digital
          presence to the next level?
        </h1>
        <p className="text-white-200 md:mt-10 my-5 text-center">
          Reach out to me today and let&apos;s discuss how I can help you
          achieve your goals.
        </p>
      </div>

      {/* Contact Form */}
      <div className="flex justify-center mt-12 mb-12">
        <div className="w-full max-w-2xl px-4">
          <form
            onSubmit={handleSubmit}
            className="relative p-8 rounded-2xl border border-purple-500/20 bg-gradient-to-br from-purple-900/10 via-blue-900/10 to-black/50 backdrop-blur-sm"
          >
            {/* Form Background Glow */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-600/5 to-blue-600/5 pointer-events-none" />

            <div className="relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                {/* Name Input */}
                <div className="flex flex-col">
                  <label className="text-white-200 text-sm font-semibold mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="px-4 py-3 rounded-lg bg-black-200 border border-white/[0.2] text-white placeholder:text-white-200 focus:outline-none focus:border-purple-500 transition-colors"
                    required
                  />
                </div>

                {/* Email Input */}
                <div className="flex flex-col">
                  <label className="text-white-200 text-sm font-semibold mb-2">
                    Your Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="px-4 py-3 rounded-lg bg-black-200 border border-white/[0.2] text-white placeholder:text-white-200 focus:outline-none focus:border-purple-500 transition-colors"
                    required
                  />
                </div>
              </div>

              {/* Message Textarea */}
              <div className="flex flex-col mb-6">
                <label className="text-white-200 text-sm font-semibold mb-2">
                  Your Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  rows={5}
                  className="px-4 py-3 rounded-lg bg-black-200 border border-white/[0.2] text-white placeholder:text-white-200 focus:outline-none focus:border-purple-500 transition-colors resize-none"
                  required
                />
              </div>

              {/* Submit Button */}
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-8 py-3 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold hover:from-purple-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105"
                >
                  Send Message
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Or alternative: Just CTA Button */}
      {/* <div className="flex justify-center mb-12">
        <a href="mailto:skreazuddin87@gmail.com">
          <MagicButton
            title="Let's get in touch"
            icon={<FaLocationArrow />}
            position="right"
          />
        </a>
      </div> */}

      <div className="flex mt-16 md:flex-row flex-col justify-between items-center">
        <p className="md:text-base text-sm md:font-normal font-light">
          Copyright © 2024 Shahadat Hossain
        </p>

        <div className="flex items-center md:gap-3 gap-6">
          {socialMedia.map((info) => (
            <a
              key={info.id}
              href={info.link}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 cursor-pointer flex justify-center items-center backdrop-filter backdrop-blur-lg saturate-180 bg-opacity-75 bg-black-200 rounded-lg border border-black-300 hover:border-purple-500 hover:bg-purple-500/10 transition-all duration-300 transform hover:scale-110"
              title={info.label}
            >
              <img src={info.img} alt={info.label} width={20} height={20} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
