export interface Product {
  id: number
  name: string
  image: string
  description: string
  shortDescription: string
  price: number
}

const products: Array<Product> = [
  {
    id: 1,
    name: 'Economy Orbit',
    image: '/placeholder.png',
    description:
      'Experience the cosmos without breaking the bank. Economy Orbit gives you access to our lower-altitude flight paths with breathtaking views of Earth\'s curvature, a comfortable pressurized cabin, and complimentary zero-gravity snacks. Perfect for first-time space travelers ready to leave the atmosphere.',
    shortDescription: 'Affordable sub-orbital flights with stunning Earth views and zero-gravity snacks.',
    price: 3000,
  },
  {
    id: 2,
    name: 'Business Class Lunar',
    image: '/placeholder.png',
    description:
      'Fly in style to lunar orbit with Kiram Airlines\' Business Class Lunar tier. Enjoy reclining capsule seats, premium gourmet meals prepared by our onboard chef droid, and priority boarding. The Lunar route offers unobstructed views of the Moon\'s surface and a commemorative mission patch upon landing.',
    shortDescription: 'Premium lunar orbit experience with gourmet dining and capsule seating.',
    price: 18500,
  },
  {
    id: 3,
    name: 'First Class Mars Express',
    image: '/placeholder.png',
    description:
      'The pinnacle of interplanetary travel. Mars Express First Class offers a private suite with panoramic viewports, a personal AI concierge, and access to the onboard spa and observation deck. Watch the Red Planet grow larger with every passing sol as you journey to humanity\'s second home in absolute luxury.',
    shortDescription: 'Private suite luxury travel to Mars with spa, AI concierge, and panoramic views.',
    price: 250000,
  },
]

export default products
