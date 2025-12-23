import React from "react";
import { assets } from "../assets/assets";

const Hero = () => {
  return (
    <div className=" w-full py-40">
      <div className="container mx-auto px-6">
        <div className="flex items-center mx-auto gap-4 border border-primary/60 rounded-full pl-2 py-2 w-full text-xs md:text-base md:w-[26%] mb-12">
          <div className="flex items-center -space-x-3">
            <img
              src={assets.profile1Img}
              className="w-8 h-8 rounded-full object-cover"
            />
            <img
              src={assets.profile2Img}
              className="w-8 h-8 rounded-full object-cover"
            />
            <img
              src={assets.profile3Img}
              className="w-8 h-8 rounded-full object-cover"
            />
            <img
              src={assets.profile4Img}
              className="w-8 h-8 rounded-full object-cover"
            />
          </div>
          <span>Trusted by 30k+ clients worldwide</span>
        </div>
        <h1 className="text-center text-dark text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-6">
          <span>We Help Businesses Scale With</span> <br />
          <span className="text-primary">Digital</span>
          <span>Solutions</span>
        </h1>
        <p className="max-w-xl mx-auto text-2xl font-thin text-dark/80 text-center mb-12">
          At NovaScale Digital, we deliver result-driven solutions by combining
          creativity, strategy, and technology to help brands grow faster.
        </p>
        <div className="mb-6 flex items-center justify-center gap-6">
          <button className="px-6 py-2.5 bg-primary text-dark rounded-full cursor-pointer font-semibold">
            Contact Me
          </button>
          <button className="px-6 py-2.5 bg-dark text-white rounded-full cursor-pointer font-semibold">
            Digital Market
          </button>
        </div>
        <div className="max-w-5xl mx-auto mt-16 rounded-2xl shadow overflow-hidden">
          <img className="w-full h-full object-cover " src={assets.heroImg} />
        </div>
      </div>
    </div>
  );
};

export default Hero;
