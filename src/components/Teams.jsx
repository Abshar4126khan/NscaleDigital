import React from "react";
import { team } from "../assets/assets";

const Teams = () => {
  return (
    <div className="py-20 bg-white" id="team">
      <div className="container mx-auto px-6 sm:px-12 md:px-24 lg:px-40">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl text-dark mb-6">Meet Our Team</h1>
          <p className="text-dark/60 max-w-2xl mx-auto text-xl">
            Behind every successful brand is a dedicated and skilled team.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {team.map((team, idx) => (
            <div
              key={idx}
              className="rounded-xl overflow-hidden border p-6 border-primary/50 bg-white flex items-center gap-6 hover:scale-105 transition duration-300 cursor-pointer"
            >
              <img
                src={team.image}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h1 className="text-sm text-dark font-semibold">{team.name}</h1>
                <p className="text-sm text-dark/60">{team.designation}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Teams;
