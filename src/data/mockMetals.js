const mockMetals = {
  Gold: {
    historical: [
      { date: "Jan", price: 6200 },
      { date: "Feb", price: 6350 },
      { date: "Mar", price: 6400 },
      { date: "Apr", price: 6520 },
      { date: "May", price: 6450 },
      { date: "Jun", price: 6500 },
    ],
    details: { prevClose: 6480.2, prevOpen: 6495.0, today: "June 15, 2024" },
    icon: "💰",
  },
  Silver: {
    historical: [
      { date: "Jan", price: 75 },
      { date: "Feb", price: 80 },
      { date: "Mar", price: 82 },
      { date: "Apr", price: 85 },
      { date: "May", price: 84 },
      { date: "Jun", price: 85 },
    ],
    details: { prevClose: 84.9, prevOpen: 85.1, today: "June 15, 2024" },
    icon: "🪙",
  },
  Platinum: {
    historical: [
      { date: "Jan", price: 3000 },
      { date: "Feb", price: 3050 },
      { date: "Mar", price: 3100 },
      { date: "Apr", price: 3120 },
      { date: "May", price: 3105 },
      { date: "Jun", price: 3120 },
    ],
    details: { prevClose: 3105.5, prevOpen: 3110.0, today: "June 15, 2024" },
    icon: "💍",
  },
  Copper: {
    historical: [
      { date: "Jan", price: 9.1 },
      { date: "Feb", price: 9.3 },
      { date: "Mar", price: 9.5 },
      { date: "Apr", price: 9.75 },
      { date: "May", price: 9.8 },
      { date: "Jun", price: 9.85 },
    ],
    details: { prevClose: 9.75, prevOpen: 9.8, today: "June 15, 2024" },
    icon: "🏭",
  },
};

export default mockMetals;
