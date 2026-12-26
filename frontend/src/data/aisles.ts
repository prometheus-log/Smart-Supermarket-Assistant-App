
export type Aisle = {
  code: string;
  name: string;
  position: {
    x: number;
    y: number;
  };
};

export const aisles: Aisle[] = [
  { code: "A1", name: "Fruits & Vegetables", position: { x: 10, y: 20 } },
  { code: "A2", name: "Dairy & Eggs", position: { x: 30, y: 20 } },
  { code: "A3", name: "Bakery & Bread", position: { x: 50, y: 20 } },
  { code: "A4", name: "Snacks & Biscuits", position: { x: 70, y: 20 } },
  { code: "A5", name: "Beverages & Juices", position: { x: 10, y: 50 } },
  { code: "A6", name: "Rice, Pulses & Grains", position: { x: 30, y: 50 } },
  { code: "A7", name: "Personal Care & Hygiene", position: { x: 50, y: 50 } },
  { code: "A8", name: "Household & Cleaning", position: { x: 70, y: 50 } },
];

