import React from "react";

const Loader = () => {
  return (
    <div className="fixed inset-0 flex-col justify-center items-center z-40 bg-gray-900/80 backdrop-blur-sm flex">
      <div className="loader"></div>
      <p className="mt-4 text-white text-lg font-semibold">Loading data...</p>
    </div>
  );
};

export default Loader;
