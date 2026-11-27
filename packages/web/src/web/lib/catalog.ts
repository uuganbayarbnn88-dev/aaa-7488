export const store = {
  name: 'ETHERNYX', instagram: 'https://www.instagram.com/ethernyx.official/',
  tiktok: 'https://www.tiktok.com/@ethernyx_',
  facebook: 'https://www.facebook.com/ethernyx.official',
  handle: '@ethernyx.official',
};
export { products, deliveryFee, type Product } from '../../shared/checkout-catalog';
export const money = (n: number) => `${new Intl.NumberFormat('en-US').format(n)} ₮`;
export const image = (id: string) => `/images/${id}.webp`;
