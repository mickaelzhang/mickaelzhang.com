export interface Photo {
  fileName: string;
  title: string;
  alt: string;
  width: number;
  height: number;
  location: string;
  useForPreview?: boolean;
}

export const PHOTOS: Photo[] = [
  {
    fileName: 'wenzhou-silhouette',
    title: 'Wenzhou',
    alt: 'A person walking through a warmly lit entrance on a dark street',
    width: 2654,
    height: 3317,
    location: 'Wenzhou',
    useForPreview: true,
  },
  {
    fileName: 'mona-lisa',
    title: 'Mona Lisa',
    alt: 'A crowd of visitors holding up cameras in front of the Mona Lisa',
    width: 3075,
    height: 3844,
    location: 'Louvre, Paris',
  },
  {
    fileName: 'beijing-airport',
    title: 'Beijing Airport',
    alt: 'A traveller silhouetted against the windows of an airport terminal',
    width: 4927,
    height: 3285,
    location: 'Beijing',
  },
  {
    fileName: 'essaouira-seagull',
    title: 'Essaouira Seagull',
    alt: 'A gull in flight over the beach in warm evening light',
    width: 3841,
    height: 4801,
    location: 'Essaouira',
    useForPreview: true,
  },

  {
    fileName: 'national-gallery-the-ambassadors',
    title: 'National Gallery - The Ambassadors',
    alt: 'A visitor standing in front of a large framed double portrait',
    width: 3790,
    height: 4738,
    location: 'London',
    useForPreview: true,
  },
  {
    fileName: 'hoa-lu-night',
    title: 'Hoa Lu Night',
    alt: 'A person sitting beside a warmly lit shop after dark',
    width: 2878,
    height: 3598,
    location: 'Hoa Lu',
  },
  {
    fileName: 'essaouira-port-fisherman',
    title: 'Essaouira Port Fisherman',
    alt: 'A fisherman bends over crates at the port as gulls circle overhead',
    width: 2400,
    height: 1920,
    location: 'Essaouira',
  },
  {
    fileName: 'paris-river-group',
    title: 'Paris River Group',
    alt: 'A group relaxes beside the Seine with Parisian buildings across the water',
    width: 2400,
    height: 3000,
    location: 'Paris',
  },
  {
    fileName: 'rabat-pigeon-wall',
    title: 'Rabat Pigeon Wall',
    alt: 'A pigeon perches on a sunlit wall against a clear blue sky',
    width: 2400,
    height: 3000,
    location: 'Rabat',
  },
];

export const FEATURED_PHOTOS = PHOTOS.filter((photo) => photo.useForPreview);
