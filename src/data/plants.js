const plantImage = (name) => new URL(`../assets/${name}.svg`, import.meta.url).href;

export const categories = [
  {
    id: 'easy-care',
    name: 'Easy-care greens',
    description: 'A gentle beginning for your indoor garden.',
    plants: [
      { id: 'monstera', name: 'Monstera Deliciosa', price: 28, image: plantImage('monstera'), description: 'Big, sculptural leaves with a little tropical personality.', care: 'Bright, indirect light' },
      { id: 'snake', name: 'Snake Plant', price: 18, image: plantImage('snake'), description: 'Upright patterned leaves. An easygoing corner companion.', care: 'Low to bright light' },
      { id: 'pothos', name: 'Golden Pothos', price: 16, image: plantImage('pothos'), description: 'Trailing heart-shaped leaves that make any shelf feel alive.', care: 'Indirect light' },
    ],
  },
  {
    id: 'aromatic',
    name: 'Aromatic favorites',
    description: 'Fresh scents and small rituals for everyday living.',
    plants: [
      { id: 'lavender', name: 'English Lavender', price: 20, image: plantImage('lavender'), description: 'Delicate purple flowers with a familiar, gentle fragrance.', care: 'Full sun' },
      { id: 'rosemary', name: 'Rosemary', price: 14, image: plantImage('rosemary'), description: 'A fragrant, needle-leaved herb for a sunny windowsill.', care: 'Full sun' },
      { id: 'mint', name: 'Spearmint', price: 12, image: plantImage('mint'), description: 'Lively green leaves and a refreshing herbal scent.', care: 'Sun to partial shade' },
    ],
  },
  {
    id: 'succulents',
    name: 'Small-space succulents',
    description: 'Little plants with plenty of character.',
    plants: [
      { id: 'aloe', name: 'Aloe Vera', price: 15, image: plantImage('aloe'), description: 'A sun-loving rosette of thick, architectural leaves.', care: 'Bright light' },
      { id: 'echeveria', name: 'Echeveria', price: 10, image: plantImage('echeveria'), description: 'A compact rosette with soft, blue-green tones.', care: 'Bright light' },
      { id: 'jade', name: 'Jade Plant', price: 17, image: plantImage('jade'), description: 'Rounded glossy leaves on a miniature tree-like shape.', care: 'Bright light' },
    ],
  },
];

export const plants = categories.flatMap((category) => category.plants);
export const formatPrice = (price) => new Intl.NumberFormat('en-US', {
  style: 'currency', currency: 'USD',
}).format(price);
