export interface Brand {
  id: string;
  name: string;
  country: string;
}

// Marques de téléviseurs supportées
export const TV_BRANDS: Brand[] = [
  { id: 'samsung', name: 'Samsung', country: 'Corée du Sud' },
  { id: 'lg', name: 'LG', country: 'Corée du Sud' },
  { id: 'sony', name: 'Sony', country: 'Japon' },
  { id: 'toshiba', name: 'Toshiba', country: 'Japon' },
  { id: 'hisense', name: 'Hisense', country: 'Chine' },
  { id: 'tcl', name: 'TCL', country: 'Chine' },
  { id: 'skyworth', name: 'Skyworth', country: 'Chine' },
  { id: 'panasonic', name: 'Panasonic', country: 'Japon' },
  { id: 'philips', name: 'Philips', country: 'Pays-Bas' },
  { id: 'haier', name: 'Haier', country: 'Chine' },
];

// Décodeurs/récepteurs supportés
export const DECODER_BRANDS: Brand[] = [
  { id: 'canalplus', name: 'Canal+ Decodeur', country: 'France' },
];

export const ALL_BRANDS: Brand[] = [...TV_BRANDS, ...DECODER_BRANDS];

export function findBrandById(id: string): Brand | undefined {
  return ALL_BRANDS.find(b => b.id === id);
}
