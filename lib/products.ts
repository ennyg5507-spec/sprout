export type Product = {
  id: number;
  name: string;
  price: string;
  location: string;
};

export let products: Product[] = [
  { id: 1, name: "Fresh Tomatoes", price: "₦5,000", location: "Lagos" },
  { id: 2, name: "Yam Tubers", price: "₦12,000", location: "Oyo" },
];

export function addProduct(product: Product) {
  products.push(product);
}