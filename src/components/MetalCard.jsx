import React from "react";
import mockMetals from "../data/mockMetals";

const MetalCard = ({ metal, price, isFavorite, toggleFavorite, handleClick }) => {
  const metallicColors = {
    Gold: ["#FFD700", "#FFC800"],
    Silver: ["#C0C0C0", "#A9A9A9"],
    Platinum: ["#E5E4E2", "#D0D0D0"],
    Copper: ["#B87333", "#A0522D"],
  };

  const data = mockMetals[metal];

  return (
    <div key={metal} className="w-1/2 p-2">
      <div
        className="card p-4 rounded-2xl   bg-amber-800"
        onClick={() => handleClick(metal)}
      >
        <div className="flex flex-row justify-between items-start mb-2">
          <span className="text-4xl">{data.icon}</span>
          <span
            className="text-xl cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite(metal);
            }}
          >
            {isFavorite ? "⭐" : "☆"}
          </span>
        </div>
        <span className="text-[40px] font-bold text-black mb-1">{metal}</span>
        <div
          style={{
            background: `linear-gradient(to right, ${metallicColors[metal][0]}, ${metallicColors[metal][1]})`,
          }}
          className="rounded-xl p-2 mt-2"
        >
          <p className="text-center text-xl font-bold text-gray-900 drop-shadow-lg">
            ${price ? price.toFixed(2) : "N/A"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default MetalCard;

