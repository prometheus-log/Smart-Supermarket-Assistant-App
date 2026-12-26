
export type ShoppingListItem = {
  id: number;
  productId: number;
  name: string;
  price: number;
  unit: string;
  quantity: number;
  isCompleted: boolean;
};

export type ShoppingList = {
  id: string;
  name: string;
  items: ShoppingListItem[];
};
