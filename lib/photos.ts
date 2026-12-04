export function lightroomPhoto(stem: string) {
  return `/image/zipline/${stem}.webp`;
}

export const homePhoto = lightroomPhoto('home');

export const ownersPhoto = {
  src: '/image/canopy-owners.jpg',
  width: 960,
  height: 1280,
  alt: {
    es: 'Los dueños del canopy bajo el letrero de bienvenida de Pirates Canopy & Zipline en Roatán',
    en: 'The owners standing beneath the Pirates Canopy & Zipline welcome sign in Roatan',
  },
};
