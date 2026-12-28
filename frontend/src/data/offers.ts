
export type Offer = {
  id: number;
  productId: number;
  title: string;
  description: string;
  discountPercentage: number;
  isActive: boolean;
  validUntil: string;
};

export const offers: Offer[] = [
  {
    id: 1,
    productId: 1,
    title: "Fresh Fruit Special",
    description: "Save on Royal Gala Apples",
    discountPercentage: 10,
    isActive: true,
    validUntil: "2027-01-15",
  },
  {
    id: 2,
    productId: 3,
    title: "Dairy Days",
    description: "Enjoy savings on Farm Fresh Milk",
    discountPercentage: 15,
    isActive: true,
    validUntil: "2027-01-15",
  },
  {
    id: 3,
    productId: 6,
    title: "Cheese Lovers Offer",
    description: "A little extra savings on cheese",
    discountPercentage: 20,
    isActive: true,
    validUntil: "2027-01-15",
  },
];

export function getActiveOffer(productId: number) {
  return offers.find(
    (offer) =>
      offer.productId === productId &&
      offer.isActive &&
      new Date(offer.validUntil).getTime() >= Date.now()
  );
}

export function getDiscountedPrice(
  price: number,
  discountPercentage: number
) {
  return Number(
    (price * (1 - discountPercentage / 100)).toFixed(2)
  );
}
