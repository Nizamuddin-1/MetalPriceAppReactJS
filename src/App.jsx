import React, { useState, useEffect } from "react";
import Dashboard from "./components/Dashboard";
import DetailsScreen from "./components/DetailsScreen";
import Landing from "./components/Landing";
import Loader from "./components/Loader";
 

const App = () => {
  const [favorites, setFavorites] = useState(new Set());
  const [fetchedPrices, setFetchedPrices] = useState({});
  const [currentMetal, setCurrentMetal] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isLanding, setIsLanding] = useState(true);

  const fetchRealtimePrices = async () => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      const simulatedData = {
        Gold: 2329.5,
        Silver: 29.5,
        Platinum: 979.0,
        Copper: 4.45,
      };
      setFetchedPrices(simulatedData);
    } catch (error) {
      console.error("Failed to fetch metal prices:", error);
      setFetchedPrices({});
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    setTimeout(() => {
      setIsLanding(false);
      setTimeout(() => {
        fetchRealtimePrices();
      }, 500);
    }, 2000);
  }, []);

  const toggleFavorite = (metal) => {
    setFavorites((prevFavorites) => {
      const newFavorites = new Set(prevFavorites);
      if (newFavorites.has(metal)) newFavorites.delete(metal);
      else newFavorites.add(metal);
      return newFavorites;
    });
  };

  return (
    <div className="app">
      {isLanding && <Landing />}
      {isLoading && !isLanding && <Loader />}
      {!isLoading && !currentMetal && (
        <Dashboard
          favorites={favorites}
          toggleFavorite={toggleFavorite}
          handleCardClick={setCurrentMetal}
          fetchedPrices={fetchedPrices}
        />
      )}
      {!isLoading && currentMetal && (
        <DetailsScreen
          currentMetal={currentMetal}
          fetchedPrices={fetchedPrices}
          goBack={() => setCurrentMetal(null)}
        />
      )}
    </div>
  );
};

export default App;

