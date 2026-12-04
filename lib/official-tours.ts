import type { Language } from './types';

const text = (en: string, es: string) => ({ en, es });

export const officialTourCatalog = {
  'pirates-zipline-tour': { name: text('Pirates Zipline Tour', 'Tour de Tirolesa Pirates'), price: 65 },
  'pirates-animal-park-adventure': { name: text('Pirates Animal Park Adventure', 'Aventura Pirates en Parque Animal'), price: 35 },
  'pirates-private-island-tour': { name: text('Pirates Private Island Tour', 'Tour Privado Pirates por la Isla'), price: 40 },
  'clear-boat-adventure': { name: text('Clear Boat Adventure', 'Aventura en Bote Transparente'), price: 65 },
  'glass-bottom-boat': { name: text('Glass Bottom Boat', 'Bote con Fondo de Cristal'), price: 75 },
  'pirates-private-island-beach-break': { name: text('Pirates Private Island Beach Break', 'Día de Playa Pirates en Isla Privada'), price: 45 },
  'reef-snorkel-adventure': { name: text('Reef Snorkel Adventure', 'Aventura de Snorkel en el Arrecife'), price: 50 },
  'captains-special-package': { name: text("Captain's Special Package", 'Paquete Especial del Capitán'), price: 130 },
  'horseback-riding': { name: text('Horseback Riding', 'Paseo a Caballo por la Playa'), price: 65 },
} satisfies Record<string, { name: Record<Language, string>; price: number }>;
