import React from "react";
import mockMetals from "../data/mockMetals";

const DetailsScreen = ({ currentMetal, fetchedPrices, goBack }) => {
  if (!currentMetal) return null;

  const data = mockMetals[currentMetal];
  const price = fetchedPrices[currentMetal];

  return (
    <div className="container  p-30">
      <div className="bg-amber-600 p-8 rounded-2xl shadow-lg border border-gray-200">
        <h2 className="text-3xl font-bold text-gray-800 mb-5 text-center">
          {currentMetal} Details
        </h2>

        <div className="bg-white p-5 rounded-2xl shadow-md mb-6">
          <p className="text-5xl font-extrabold text-gray-900 mb-2">
            ${price.toFixed(2)}
          </p>
          <p className="text-lg text-gray-600">Current Price</p>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-md mb-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">
            Price Trend (Last 6 Months)
          </h3>
          <div className="chart-placeholder flex justify-center items-center h-48 bg-gray-100 rounded-lg">
            <p className="text-gray-500 italic">Chart Placeholder</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-md">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Key Details</h3>
          <p className="text-base text-gray-700 mb-2">
            <span className="font-bold">Previous Close:</span>{" "}
            ${data.details.prevClose}
          </p>
          <p className="text-base text-gray-700 mb-2">
            <span className="font-bold">Previous Open:</span>{" "}
            ${data.details.prevOpen}
          </p>
          <p className="text-base text-gray-700">
            <span className="font-bold">Today's Date:</span> {data.details.today}
          </p>
        </div>

        <button
          onClick={goBack}
          className="mt-8 w-full py-3 bg-gray-800 text-white font-bold rounded-xl hover:bg-gray-700 transition"
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
};

export default DetailsScreen;
