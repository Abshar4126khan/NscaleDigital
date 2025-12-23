import React from "react";
import { FaEnvelope, FaUser } from "react-icons/fa";
import { FaArrowRightLong } from "react-icons/fa6";

const Contact = () => {
  return (
    <div id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl text-dark mb-6">Contact Us</h1>
          <p className="text-dark/60 max-w-xl mx-auto">
            Let’s talk! Whether it’s a quick question or a big project, we’re
            just a message away.
          </p>
        </div>
        <div className="max-w-2xl mx-auto">
          <form action="">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="" className="block mb-2 text-drak ">
                  Your Name
                </label>
                <div className="flex items-center gap-4 py-2 border border-drak/48 pl-4 rounded">
                  <FaUser />
                  <input
                    className="w-full outline-none placeholder:text-dark/60 placeholder:text-sm"
                    placeholder="Enter your name"
                    type="textx"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="" className="block mb-2 text-drak ">
                  Your Email
                </label>
                <div className="flex items-center gap-4 py-2 border border-drak/48 pl-4 rounded">
                  <FaEnvelope />
                  <input
                    className="w-full outline-none placeholder:text-dark/60 placeholder:text-sm"
                    placeholder="Enter your email address"
                    type="textx"
                  />
                </div>
              </div>
            </div>
            <div className="mt-6">
              <label htmlFor="" className="block mb-2 text-dark">
                Your Message
              </label>
              <textarea
                name=""
                id=""
                placeholder="Write your message here"
                className="w-full h-58 px-6 py-6 outline-none border border-dark/40 rounded"
              ></textarea>
              <button className="bg-primary px-6 py-2.5 mt-6 rounded-full text-dark font-semibold cursor-pointer flex items-center gap-2">
                submit <FaArrowRightLong />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
