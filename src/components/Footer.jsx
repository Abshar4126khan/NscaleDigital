import React from "react";
import { FaFacebook, FaGoogle, FaInstagram, FaLinkedin } from "react-icons/fa";
import { FaX } from "react-icons/fa6";

const Footer = () => {
  return (
    <div className="py-20">
      <div className="container mx-auto px-6 sm:px-12 md:px-24 lg:px-40">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <div className="mb-4">
              <span className="text-dark text-2xl font-semibold">
                NScaleDigital
              </span>
              <div className="w-4 h-4 bg-primary rounded-full"></div>
            </div>
            <p className="mb-4 text-dark/60">
              Empowering businesses through design, technology, and marketing.
            </p>
            <div className="flex items-center gap-6 py-2 font-semibold text-dark/70">
              <a href="#home">Home</a>
              <a href="#services">Services</a>
              <a href="#work">Our Work</a>
              <a href="#contact">Contact Us</a>
            </div>
          </div>

          <div>
            <h3 className="text-dark text-xl font-semibold mb-3">
              Subscribe to our Newsletter
            </h3>
            <p className="text-sm text-dark/70">
              Get insights, updates, and industry tips delivered weekly.
            </p>
            <div className="mt-4 flex flex-col md:flex-row items-start gap-2">
              <input
                type="text"
                placeholder="Enter your email"
                className="w-full px-6 py-3 border border-dark/40 rounded outline-none placeholder:text-sm placeholder:text-dark/60"
              />
              <button className="px-6 py-3 bg-primary rounded text-dark font-semibold cursor-pointer">
                Subscribe
              </button>
            </div>
          </div>
        </div>
        <div className="mt-6 border-t border-t-dark/40 py-4 flex flex-col md:flex-row items-start gap-6 justify-between">
          <p className="text-dark/70">
            Copyright 2025 © 2025 TheAbsharCodes — All Rights Reserved.
          </p>
          <div className="flex items-center gap-4 text-xl text-primary">
            <FaFacebook className="cursor-pointer" />
            <FaX className="cursor-pointer" />
            <FaInstagram className="cursor-pointer" />
            <FaLinkedin className="cursor-pointer" />
            <FaGoogle className="cursor-pointer" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
