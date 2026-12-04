import { lightroomPhoto } from './photos';
import type { GalleryItem } from './types';

type PhotoEntry = [stem: string, category: GalleryItem['category'], es: string, en: string];

const lightroomEntries: PhotoEntry[] = [
  ['DSC_0140', 'tirolesas', 'Con los brazos abiertos sobre la selva', 'Arms spread wide above the rainforest'],
  ['home', 'equipo', 'El equipo bajo el letrero de bienvenida', 'The crew under the welcome sign'],
  ['DSC_0098', 'paisajes', 'El Caribe asoma entre las copas de los árboles', 'A glimpse of the Caribbean beyond the treetops'],
  ['DSC_0152', 'plataformas', 'Una parada en la plataforma del gran árbol', 'A stop on the platform beside the broad tree trunk'],
  ['DSC_0004', 'visitantes', 'Un grupo de turistas acompañado por sus guías', 'A group of tourists accompanied by their guides'],
  ['DSC_0063', 'visitantes', 'Dos visitantes posan con sus cascos junto a la plataforma', 'Two visitors in helmets pose beside the platform'],
  ['DSC_0077', 'guias', 'Un guía de rojo en la escalera del circuito', 'A guide in red on the course steps'],
  ['DSC_0125', 'tirolesas', 'Un giro de cabeza en la tirolesa', 'An upside-down ride on the zipline'],
  ['DSC_0169', 'visitantes', 'Un abrazo frente al letrero de Roatán', 'An embrace in front of the Roatán sign'],
  ['DSC_0090', 'guias', 'Los guías recorren un sendero entre árboles y lianas', 'Guides make their way along a trail through trees and vines'],
  ['DSC_0016', 'tirolesas', 'Un vuelo en tándem a la sombra de los árboles', 'A tandem ride in the shade of the trees'],
  ['DSC_0188', 'guias', 'La tripulación reunida frente al letrero rojo del parque', 'The crew gathered in front of the red park sign'],
  ['DSC_0001', 'visitantes', 'Los guías junto a los pasajeros del transporte', 'Guides stand with passengers at the back of the shuttle'],
  ['DSC_0005', 'instalaciones', 'El transporte atraviesa la entrada arbolada', 'The shuttle passes through the tree-lined entrance'],
  ['DSC_0011', 'tirolesas', 'Un cruce por el claro entre las copas', 'Crossing a clearing between the treetops'],
  ['DSC_0012', 'tirolesas', 'La llegada en tándem entre las ramas', 'A tandem pair approaches through the branches'],
  ['DSC_0014', 'tirolesas', 'Una visitante vuela sobre la ladera verde', 'A visitor rides above the green hillside'],
  ['DSC_0017', 'tirolesas', 'Dos personas cruzan juntas el bosque en tirolesa', 'Two riders cross the forest together on a zipline'],
  ['DSC_0020', 'tirolesas', 'Una visitante y un guía sobre el valle arbolado', 'A visitor and guide above the wooded valley'],
  ['DSC_0021', 'guias', 'El guía acompaña a una visitante en pleno vuelo', 'A guide accompanies a visitor mid-flight'],
  ['DSC_0022', 'guias', 'Un guía suspendido bajo el cable entre los árboles', 'A guide suspended below the cable among the trees'],
  ['DSC_0029', 'paisajes', 'El cable de la tirolesa cruza una quebrada cubierta de bosque', 'The zipline crosses a forested ravine'],
  ['DSC_0030', 'tirolesas', 'Un casco azul destaca sobre el bosque', 'A blue helmet stands out above the forest'],
  ['DSC_0031', 'tirolesas', 'Un visitante se acerca por el cable con las piernas extendidas', 'A rider approaches on the cable with legs outstretched'],
  ['DSC_0035', 'tirolesas', 'Un visitante de casco azul se desliza entre las ramas', 'A visitor in a blue helmet glides between the branches'],
  ['DSC_0064', 'visitantes', 'Dos visitantes sonríen junto a la baranda de la plataforma', 'Two visitors smile beside the platform railing'],
  ['DSC_0065', 'guias', 'Un guía atiende al grupo en la plataforma de salida', 'A guide assists the group on the launch platform'],
  ['DSC_0067', 'visitantes', 'Dos visitantes con arnés al pie de la plataforma', 'Two visitors in harnesses at the foot of the platform'],
  ['DSC_0072', 'visitantes', 'El grupo deja el transporte y sube a pie por el sendero', 'The group leaves the shuttle and walks up the trail'],
  ['DSC_0074', 'plataformas', 'Visitantes y guías junto a las escaleras de madera', 'Visitors and guides beside the wooden steps'],
  ['DSC_0076', 'plataformas', 'Junto a la baranda naranja antes de subir a la plataforma', 'Beside the orange railing before climbing to the platform'],
  ['DSC_0078', 'visitantes', 'Dos visitantes con casco esperan junto a las escaleras', 'Two visitors in helmets wait by the steps'],
  ['DSC_0082', 'tirolesas', 'Un visitante sonríe al deslizarse bajo las ramas', 'A rider smiles while gliding beneath the branches'],
  ['DSC_0102', 'tirolesas', 'Una travesía en tirolesa con el valle al fondo', 'A zipline crossing with the valley in the background'],
  ['DSC_0105', 'tirolesas', 'Un visitante y su guía vuelan sobre la ladera', 'A rider and guide glide above the hillside'],
  ['DSC_0133', 'tirolesas', 'Un visitante vuela con las piernas extendidas sobre el claro', 'A rider stretches out above the clearing'],
  ['DSC_0141', 'tirolesas', 'Una visitante saluda con los brazos abiertos en la tirolesa', 'A rider greets the camera with arms spread wide on the zipline'],
  ['DSC_0145', 'tirolesas', 'Un visitante se desliza de lado frente al follaje', 'A side view of a rider gliding past the foliage'],
  ['DSC_0149', 'tirolesas', 'Una visitante cruza frente a una pared de vegetación', 'A rider crosses in front of a wall of greenery'],
  ['DSC_0164', 'guias', 'Visitantes y guías con arnés en la entrada del parque', 'Visitors and guides in harnesses at the park entrance'],
  ['DSC_0165', 'visitantes', 'El grupo posa delante del arco de bienvenida', 'The group poses in front of the welcome arch'],
  ['DSC_0168', 'visitantes', 'Dos visitantes ante el letrero de Pirates Zipline Roatán', 'Two visitors at the Pirates Zipline Roatán sign'],
  ['DSC_0184', 'guias', 'La tripulación pirata saluda en la entrada', 'The pirate crew waves at the entrance'],
  ['DSC_0186', 'guias', 'Sombreros piratas y camisas rojas en el retrato del equipo', 'Pirate hats and red shirts in a crew portrait'],
  ['DSC_0190', 'visitantes', 'El grupo posa junto al letrero entre las palmeras', 'The group poses by the sign among the palms'],
  ['DSC_0192', 'guias', 'Retrato de la tripulación bajo el arco de bienvenida', 'Crew portrait beneath the welcome arch'],
  ['DSC_0194', 'visitantes', 'Un retrato al pie del arco de Pirates of the Caribbean', 'A portrait beneath the Pirates of the Caribbean arch'],
  ['DSC_0198', 'equipo', 'Miss Valjean, dueña de Pirates of the Caribbean Canopy', 'Miss Valjean, owner of Pirates of the Caribbean Canopy'],
  ['DSC_0213', 'guias', 'El equipo de rojo en el pabellón pirata', 'The crew in red inside the pirate pavilion'],
  ['DSC_0215', 'guias', 'Retrato del equipo bajo las velas naranjas del pabellón', 'Crew portrait under the orange sails in the pavilion'],
  ['DSC_0217', 'guias', 'La tripulación posa junto al mástil del pabellón', 'The crew poses beside the pavilion mast'],
  ['DSC_0220', 'guias', 'Nuestros guías piratas posan con su bandera', 'Our pirate guides pose with their flag'],
  ['DSC_0222', 'equipo', 'Foto del equipo en el pabellón', 'A group photo of our crew in the pavilion'],
  ['DSC_0223', 'visitantes', 'Un recuerdo con la tripulación en el pabellón', 'A group portrait with the crew inside the pavilion'],
  ['DSC_0230', 'equipo', 'Tres miembros del equipo posan bajo la bandera pirata', 'Three staff members pose beneath the pirate flag'],
  ['DSC_0231', 'visitantes', 'Un retrato de tres visitantes en el pabellón', 'A portrait of three visitors inside the pavilion'],
];

export const retiredGalleryIds = new Set([
  'lightroom-DSC_0090', 'lightroom-DSC_0016', 'lightroom-DSC_0005', 'lightroom-DSC_0017',
  'lightroom-DSC_0021', 'lightroom-DSC_0072', 'lightroom-DSC_0076', 'lightroom-DSC_0164',
  'lightroom-DSC_0184', 'lightroom-DSC_0194', 'lightroom-DSC_0217', 'lightroom-DSC_0223', 'lightroom-DSC_0231',
  'lightroom-DSC_0004', 'lightroom-DSC_0077', 'lightroom-DSC_0012', 'lightroom-DSC_0020',
  'lightroom-DSC_0030', 'lightroom-DSC_0165', 'lightroom-DSC_0186', 'lightroom-DSC_0213', 'lightroom-DSC_0215',
  'gallery-zipline-visitors', 'gallery-capuchin-visit', 'gallery-cruise-port-welcome',
]);

export function withoutRetiredGalleryPhotos(gallery: GalleryItem[]) {
  return gallery.filter((item) => !retiredGalleryIds.has(item.id));
}

export const lightroomGallery: GalleryItem[] = lightroomEntries.map(([stem, category, es, en], index) => ({
  id: `lightroom-${stem}`,
  title: { es, en },
  category,
  imageUrl: lightroomPhoto(stem),
  isFeatured: index < 9,
  type: 'image',
}));

export const wildlifeGallery: GalleryItem[] = [
  {
    id: 'local-gallery-11',
    title: { es: 'Un perezoso colgado de las ramas', en: 'A sloth hanging from the branches' },
    category: 'animales',
    imageUrl: '/image/WhatsApp%20Image%202026-09-21%20at%208.25.05%20PM.jpeg',
    isFeatured: true,
    type: 'image',
  },
  {
    id: 'local-gallery-9',
    title: { es: 'Una guacamaya roja en su percha', en: 'A scarlet macaw on its perch' },
    category: 'animales',
    imageUrl: '/image/WhatsApp%20Image%202026-09-21%20at%208.25.04%20PM%20(1).jpeg',
    isFeatured: true,
    type: 'image',
  },
  {
    id: 'local-gallery-17',
    title: { es: 'Un mono capuchino mira a la cámara', en: 'A capuchin monkey looks at the camera' },
    category: 'animales',
    imageUrl: '/image/WhatsApp%20Image%202026-09-21%20at%208.25.06%20PM%20(1).jpeg',
    isFeatured: true,
    type: 'image',
  },
];

const visitorEntries: PhotoEntry[] = [
  ['sloth-visit', 'animales', 'Nuestra pequeña pirata nos muestra un perezoso', 'Our little pirate shows us a sloth'],
  ['guinea-pig-enclosure', 'animales', 'Un visitante junto a un grupo de cobayas', 'A visitor beside a group of guinea pigs'],
  ['zipline-visitors', 'visitantes', 'Dos visitantes con cascos y arneses frente al paisaje de Roatán', 'Two visitors in helmets and harnesses with a view of Roatan'],
  ['guinea-pig-visit', 'animales', 'Nuestra pequeña pirata sostiene una cobaya', 'Our little pirate holds a guinea pig'],
  ['capuchin-visit', 'animales', 'Nuestra pequeña pirata nos muestra dos monos capuchinos', 'Our little pirate shows us two capuchin monkeys'],
  ['scarlet-macaw-visit', 'animales', 'Nuestra pequeña pirata alimenta a una guacamaya roja', 'Our little pirate feeds a scarlet macaw'],
  ['cruise-port-welcome', 'equipo', 'Nuestro conductor pirata recibe a los pasajeros del crucero en el puerto', 'Our pirate driver welcomes cruise passengers at the port'],
];

export const visitorGallery = visitorEntries.map<GalleryItem>(([stem, category, es, en]) => ({
  id: `gallery-${stem}`,
  title: { es, en },
  category,
  imageUrl: `/image/gallery/${stem}.jpg`,
  isFeatured: false,
  type: 'image',
}));

export const galleryPhotos = withoutRetiredGalleryPhotos([
  ...lightroomGallery.slice(0, 3),
  wildlifeGallery[0],
  ...lightroomGallery.slice(3, 6),
  wildlifeGallery[1],
  ...lightroomGallery.slice(6, 9),
  wildlifeGallery[2],
  ...lightroomGallery.slice(9),
  ...visitorGallery,
]);
