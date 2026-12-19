export const TRAFFIC_TEMPLATES = {
  COLLEGE_ERP: {
    name: "College ERP",
    description: "Traffic mainly during college working hours.",
    traffic: [
      5, 3, 2, 2, 3, 5,
      15, 40, 80, 120, 150, 100,
      70, 90, 130, 150, 100, 50,
      25, 15, 10, 8, 6, 5,
    ],
  },

  FOOD_DELIVERY: {
    name: "Food Delivery",
    description: "Traffic peaks during lunch and dinner.",
    traffic: [
      5, 3, 2, 2, 3, 5,
      10, 20, 35, 45, 70, 120,
      150, 100, 70, 60, 65, 90,
      140, 180, 200, 150, 80, 30,
    ],
  },
};
