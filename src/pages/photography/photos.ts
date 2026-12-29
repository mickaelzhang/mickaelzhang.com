export interface Photo {
  src: string;
  title: string;
  alt: string;
  width: number;
  height: number;
  location: string;
  useForPreview?: boolean;
}

export const PHOTOS: Photo[] = [
  {
    src: '/photography/wenzhou.avif',
    title: 'Wenzhou',
    alt: 'A person walking through a warmly lit entrance on a dark street',
    width: 2654,
    height: 3317,
    location: 'Wenzhou',
    useForPreview: true,
  },
  {
    src: '/photography/mono-lisa.avif',
    title: 'Mona Lisa',
    alt: 'A crowd of visitors holding up cameras in front of the Mona Lisa',
    width: 3075,
    height: 3844,
    location: 'Louvre, Paris',
  },
  {
    src: '/photography/beijing-airport.avif',
    title: 'Beijing Airport',
    alt: 'A traveller silhouetted against the windows of an airport terminal',
    width: 4927,
    height: 3285,
    location: 'Beijing',
  },
  {
    src: '/photography/essaouira-seagull.avif',
    title: 'Essaouira Seagull',
    alt: 'A gull in flight over the beach in warm evening light',
    width: 3841,
    height: 4801,
    location: 'Essaouira',
    useForPreview: true,
  },

  {
    src: '/photography/national-portrait-gallery.avif',
    title: 'National Portrait Gallery',
    alt: 'A visitor standing in front of a large framed double portrait',
    width: 3790,
    height: 4738,
    location: 'London',
    useForPreview: true,
  },
  {
    src: '/photography/ninhbinh.avif',
    title: 'Ninh Binh',
    alt: 'A person sitting beside a warmly lit shop after dark',
    width: 2878,
    height: 3598,
    location: 'Ninh Binh',
  },
];

export const FEATURED_PHOTOS = PHOTOS.filter((photo) => photo.useForPreview);
