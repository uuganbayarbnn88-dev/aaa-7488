export const store = {
  name: 'ETHERNYX', instagram: 'https://www.instagram.com/ethernyx.official/',
  tiktok: 'https://www.tiktok.com/@ethernyx_',
  facebook: 'https://www.facebook.com/ethernyx.official',
  handle: '@ethernyx.official',
};
export const products = [
  { id: 'spike', model: '01', name: 'Өргөст гинжтэй чихэвч', short: 'Өргөст гинж', price: 59900,
    images: ['ethernyx-1', 'ethernyx-2', 'ethernyx-3'],
    description: 'Мөнгөлөг, өргөст хэлбэрийн гинжээр чимэглэсэн утастай чихэвч.' },
  { id: 'link', model: '02', name: 'Холбоост гинжтэй чихэвч', short: 'Холбоост гинж', price: 59900,
    images: ['ethernyx-4', 'ethernyx-5', 'ethernyx-6'],
    description: 'Мөнгөлөг урт холбоос бүхий гинжээр чимэглэсэн утастай чихэвч.' },
];
export type Product = (typeof products)[number];
export const money = (n: number) => `${new Intl.NumberFormat('en-US').format(n)} ₮`;
export const image = (id: string) => `/images/${id}.webp`;
