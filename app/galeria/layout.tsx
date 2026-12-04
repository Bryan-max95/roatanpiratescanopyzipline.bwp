import { createMetadata } from '@/lib/seo';
export const metadata = createMetadata({
  title: 'Roatan Canopy Photo Gallery | Pirates of the Caribbean Zipline',
  description: 'Meet the owners of Pirates Canopy & Zipline and explore photos of treetop rides, island guides, visitors and wildlife in Roatan.',
  path: '/galeria',
  keywords: ['Roatan photos', 'Roatan zipline gallery', 'Roatan canopy', 'Roatan wildlife'],
});
export default function Layout({ children }: { children: React.ReactNode }) { return children; }
