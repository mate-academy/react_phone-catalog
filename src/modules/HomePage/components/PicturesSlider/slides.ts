export type Slide = {
  id: string;
  title: string;
  subtitle: string;
  link: string;
  image: string;
  theme: 'violet' | 'ocean' | 'sunset';
};

export const SLIDES: Slide[] = [
  {
    id: 'iphone-14-pro',
    title: 'iPhone 14 Pro',
    subtitle: 'Pro. Beyond. Now available in our store!',
    link: '/product/apple-iphone-14-pro-128gb-spaceblack',
    image: 'img/phones/apple-iphone-14-pro/spaceblack/00.webp',
    theme: 'violet',
  },
  {
    id: 'ipad-pro',
    title: 'iPad Pro 11"',
    subtitle: 'Supercharged by M1. Your next computer is not a computer.',
    link: '/product/apple-ipad-pro-11-2021-128gb-spacegray',
    image: 'img/tablets/apple-ipad-pro-11-2021/spacegray/00.webp',
    theme: 'ocean',
  },
  {
    id: 'watch-series-6',
    title: 'Apple Watch Series 6',
    subtitle: 'The future of health is on your wrist.',
    link: '/product/apple-watch-series-6-44mm-blue',
    image: 'img/accessories/apple-watch-series-6/blue/00.webp',
    theme: 'sunset',
  },
];
