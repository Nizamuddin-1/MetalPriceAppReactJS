import React from "react";
import mockMetals from "../data/mockMetals";
import MetalCard from "./MetalCard";

const Dashboard = ({ favorites, toggleFavorite, handleCardClick, fetchedPrices }) => {
  return (
    <div className="container p-16">
      <h1 className="text-3xl font-bold text-black mb-6 drop-shadow-lg">
        Dashboard
      </h1>

      {favorites.size > 0 && (
        <div className="mb-8">
          <h2 className="text-xl text-yellow-300 font-bold mb-3">My Favorites</h2>
          <div className="flex flex-wrap -m-2">
            {[...favorites].map((metal) => (
              <MetalCard
                key={metal}
                metal={metal}
                price={fetchedPrices[metal]}
                isFavorite={true}
                toggleFavorite={toggleFavorite}
                handleClick={handleCardClick}
              />
            ))}
          </div>
        </div>
      )}

      <div>
        <h2 className="text-xl text-white font-bold mb-3">All Metals</h2>
        <div className="flex flex-wrap -m-2">
          {Object.keys(mockMetals).map((metal) => (
            <MetalCard
              key={metal}
              metal={metal}
              price={fetchedPrices[metal]}
              isFavorite={favorites.has(metal)}
              toggleFavorite={toggleFavorite}
              handleClick={handleCardClick}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
