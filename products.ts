export type Product = {
  id: string;
  caseNumber: string;
  title: string;
  subtitle: string;
  category: 'Urban Noir' | 'Detective Desk' | 'Forgotten Places' | 'The Archive';
  price: number;
  image: string;
  description: string;
  details: string[];
  status: 'Open' | 'Cold' | 'Closed';
  edition: string;
};

export const CURRENCY = 'PKR';

export const FREE_SHIPPING_THRESHOLD = 12000;
export const SHIPPING_COST = 800;

export const PRODUCTS: Product[] = [
  {
    id: 'cc-001',
    caseNumber: 'CASE FILE №001',
    title: 'The Inspector\u2019s Desk',
    subtitle: 'Everything laid out. Nothing solved.',
    category: 'Detective Desk',
    price: 4400,
    image: 'https://images.pexels.com/photos/7319084/pexels-photo-7319084.jpeg?auto=compress&cs=tinysrgb&h=900&w=600',
    description:
      'Documents, cipher, and a half-finished note. The inspector stepped out for coffee in 1973 and was never seen again. The case remains on his desk, untouched under a thin layer of dust.',
    details: ['12\u2033 \u00d7 16\u2033 gicl\u00e9e print', 'Hahnem\u00fchle 308gsm matte paper', 'Hand-numbered edition of 60', 'Archival pigment inks'],
    status: 'Open',
    edition: 'Edition of 60',
  },
  {
    id: 'cc-002',
    caseNumber: 'CASE FILE №002',
    title: 'Lamplight Alley',
    subtitle: 'The witness never came forward.',
    category: 'Urban Noir',
    price: 3800,
    image: 'https://images.pexels.com/photos/8382287/pexels-photo-8382287.jpeg?auto=compress&cs=tinysrgb&h=900&w=600',
    description:
      'A street swallowed by fog. A single lamp still burning at 3:14 AM. The only trace of the figure who passed through three hours before the report was filed \u2014 a shadow burned into the photograph.',
    details: ['12\u2033 \u00d7 16\u2033 gicl\u00e9e print', 'Hahnem\u00fchle 308gsm matte paper', 'Hand-numbered edition of 75', 'Archival pigment inks'],
    status: 'Cold',
    edition: 'Edition of 75',
  },
  {
    id: 'cc-003',
    caseNumber: 'CASE FILE №003',
    title: 'The Vanishing Point',
    subtitle: 'Two entered. None returned.',
    category: 'Forgotten Places',
    price: 4200,
    image: 'https://images.pexels.com/photos/6858063/pexels-photo-6858063.jpeg?auto=compress&cs=tinysrgb&h=900&w=600',
    description:
      'A path through the trees that does not appear on any survey map. Locals call it the vanishing point. Hikers report the same sound \u2014 footsteps a half-second behind their own, growing closer.',
    details: ['12\u2033 \u00d7 16\u2033 gicl\u00e9e print', 'Hahnem\u00fchle 308gsm matte paper', 'Hand-numbered edition of 70', 'Archival pigment inks'],
    status: 'Open',
    edition: 'Edition of 70',
  },
  {
    id: 'cc-004',
    caseNumber: 'CASE FILE №004',
    title: 'The Subject',
    subtitle: 'No name on file. No face in focus.',
    category: 'Urban Noir',
    price: 4600,
    image: 'https://images.pexels.com/photos/15326392/pexels-photo-15326392.jpeg?auto=compress&cs=tinysrgb&h=900&w=600',
    description:
      'A silhouette captured against the blinds. The subject gave a false name at the front desk and left before the film was developed. The hat was never claimed from the lost-and-found.',
    details: ['12\u2033 \u00d7 16\u2033 gicl\u00e9e print', 'Hahnem\u00fchle 308gsm matte paper', 'Hand-numbered edition of 50', 'Archival pigment inks'],
    status: 'Cold',
    edition: 'Edition of 50',
  },
  {
    id: 'cc-005',
    caseNumber: 'CASE FILE №005',
    title: 'The Front Page',
    subtitle: 'The story was pulled before press.',
    category: 'The Archive',
    price: 3600,
    image: 'https://images.pexels.com/photos/8382290/pexels-photo-8382290.jpeg?auto=compress&cs=tinysrgb&h=900&w=600',
    description:
      'A front page set in lead but never printed. The editor pulled it at 3:00 AM and locked the forms in a drawer. The drawer was found empty forty years later. The story was never told.',
    details: ['11\u2033 \u00d7 14\u2033 gicl\u00e9e print', 'Hahnem\u00fchle 308gsm matte paper', 'Hand-numbered edition of 80', 'Archival pigment inks'],
    status: 'Closed',
    edition: 'Edition of 80',
  },
  {
    id: 'cc-006',
    caseNumber: 'CASE FILE №006',
    title: 'The Mistbound Grove',
    subtitle: 'They never found the trail again.',
    category: 'Forgotten Places',
    price: 4000,
    image: 'https://images.pexels.com/photos/29547573/pexels-photo-29547573.jpeg?auto=compress&cs=tinysrgb&h=900&w=600',
    description:
      'A surveyor marked this grove in 1888. Returning the next morning, the trail was gone. The trees had rearranged. The mist has not lifted since. Surveyors stopped coming in 1901.',
    details: ['12\u2033 \u00d7 16\u2033 gicl\u00e9e print', 'Hahnem\u00fchle 308gsm matte paper', 'Hand-numbered edition of 65', 'Archival pigment inks'],
    status: 'Cold',
    edition: 'Edition of 65',
  },
];

export const CATEGORIES = [
  'All Cases',
  'Urban Noir',
  'Detective Desk',
  'Forgotten Places',
  'The Archive',
] as const;

export type Category = (typeof CATEGORIES)[number];
