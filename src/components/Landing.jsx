import React from "react";

const Landing = () => {
  return (
    <div className="fixed inset-0 flex flex-col justify-center items-center z-50 bg-gray-900">
      <h1 className="text-5xl md:text-6xl text-white font-extrabold mb-4 drop-shadow-lg text-center">
        MetalVault
      </h1>
      <p className="text-lg md:text-xl text-gray-300 font-medium text-center">
        Your Pro-Grade Price Tracker
      </p>
      <div className="mt-10 animate-pulse text-yellow-400 text-4xl">💰</div>
    </div>
  );
};

export default Landing;
