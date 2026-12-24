type Slide = {
  id: number;
  path: string;
  classKey: string;
  textContainerClassKey: string;
  title: {
    text: string;
    classKey: string;
  };
  subtitle: {
    text: string;
    classKey: string;
  };
  button: {
    text: string;
    classKey: string;
  };
  imageContainerClassKey: string;
  image: {
    classKey: string;
    alt: string;
  } & ({ pathMobile: string } | { pathDesktop: string });
};

export const slides: Slide[] = [
  {
    id: 1,
    path: '#',
    classKey: 'devices',
    textContainerClassKey: 'devices_text_container',
    title: {
      text: 'Apple devices',
      classKey: 'devices_title',
    },
    subtitle: {
      text: 'iPhone • iPad • Apple Watch',
      classKey: 'devices_subtitle',
    },
    button: {
      text: 'Explore',
      classKey: 'devices_button',
    },
    imageContainerClassKey: 'devices_image_container',
    image: {
      pathDesktop: './img/slider/desktop/products.png',
      classKey: 'devices_image',
      alt: 'Apple devices',
    },
  },
  {
    id: 2,
    path: '/phones/apple-iphone-14-pro-128gb-spaceblack',
    classKey: 'iPhone',
    textContainerClassKey: 'iPhone_text_container',
    title: {
      text: 'iPhone 14 Pro',
      classKey: 'iPhone_title',
    },
    subtitle: {
      text: 'Pro power in your hands',
      classKey: 'iPhone_subtitle',
    },
    button: {
      text: 'Shop now',
      classKey: 'iPhone_button',
    },
    imageContainerClassKey: 'iPhone_image_container',
    image: {
      pathMobile: './img/slider/mobile/iPhone.png',
      pathDesktop: './img/slider/desktop/iPhone.png',
      classKey: 'iPhone_image',
      alt: 'iPhone 14 Pro',
    },
  },
  {
    id: 3,
    path: '/accessories/apple-watch-series-6-40mm-space-gray',
    classKey: 'apple_watch',
    textContainerClassKey: 'apple_watch_text_container',
    title: {
      text: 'Apple Watch',
      classKey: 'apple_watch_title',
    },
    subtitle: {
      text: 'Heart Rate       Blood Oxygen       Fitness Tracking',
      classKey: 'apple_watch_subtitle',
    },
    button: {
      text: 'Shop now',
      classKey: 'apple_watch_button',
    },
    imageContainerClassKey: 'apple_watch_image_container',
    image: {
      pathMobile: './img/slider/mobile/apple-watch.png',
      classKey: 'apple_watch_image',
      alt: 'Apple Watch Series 6',
    },
  },
];
