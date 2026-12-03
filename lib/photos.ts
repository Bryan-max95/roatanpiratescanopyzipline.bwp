export function lightroomPhoto(stem: string) {
  return `/image/zipline/${stem}.webp`;
}

export const homePhoto = lightroomPhoto('home');
