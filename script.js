const sweaterSeed = [
  {
    id: 1,
    name: 'White Sweater',
    color: 'White',
    category: 'Sweater',
    imageName: 'white-sweater.jpg',
    accent: '#f8f8f4',
    detail: 'Soft ribbed knit with a relaxed silhouette.',
    material: '100% merino wool',
    stripeStyles: [
      { name: 'Plain', priceBySize: { 22: 550, 24: 590, 26: 620, 28: 640, 30: 670, 32: 700, 34: 750, 36: 800, 38: 850, 40: 900, 42: 1100 } },
      { name: 'Open', priceBySize: { 22: 800, 24: 850, 26: 900, 28: 950, 30: 1000, 32: 1050, 34: 1150, 36: 1250, 38: 1350, 40: 1450, 42: 1550 } },
      { name: 'White Stripe', priceBySize: { 22: 570, 24: 610, 26: 640, 28: 660, 30: 690, 32: 720, 34: 770, 36: 820, 38: 870, 40: 920, 42: 1150 } },
      { name: 'Sky Blue Stripe', priceBySize: { 22: 570, 24: 610, 26: 640, 28: 660, 30: 690, 32: 720, 34: 770, 36: 820, 38: 870, 40: 920, 42: 1150 } },
      { name: 'Navy Blue Stripe', priceBySize: { 22: 570, 24: 610, 26: 640, 28: 660, 30: 690, 32: 720, 34: 770, 36: 820, 38: 870, 40: 920, 42: 1150 } },
      { name: 'Black Stripe', priceBySize: { 22: 570, 24: 610, 26: 640, 28: 660, 30: 690, 32: 720, 34: 770, 36: 820, 38: 870, 40: 920, 42: 1150 } },
    ],
  },
  {
    id: 2,
    name: 'Blue Sweater',
    color: 'Blue',
    category: 'Sweater',
    imageName: 'blue-sweater.jpg',
    accent: '#5f8fc3',
    detail: 'A calm blue tone with lightweight warmth.',
    material: 'Cotton blend',
    stripeStyles: [
      { name: 'Plain', priceBySize: { 22: 550, 24: 590, 26: 620, 28: 640, 30: 670, 32: 700, 34: 750, 36: 800, 38: 850, 40: 900, 42: 1100 } },
      { name: 'Open', priceBySize: { 22: 800, 24: 850, 26: 900, 28: 950, 30: 1000, 32: 1050, 34: 1150, 36: 1250, 38: 1350, 40: 1450, 42: 1550 } },
      { name: 'White Stripe', priceBySize: { 22: 570, 24: 610, 26: 640, 28: 660, 30: 690, 32: 720, 34: 770, 36: 820, 38: 870, 40: 920, 42: 1150 } },
      { name: 'Sky Blue Stripe', priceBySize: { 22: 570, 24: 610, 26: 640, 28: 660, 30: 690, 32: 720, 34: 770, 36: 820, 38: 870, 40: 920, 42: 1150 } },
      { name: 'Navy Blue Stripe', priceBySize: { 22: 570, 24: 610, 26: 640, 28: 660, 30: 690, 32: 720, 34: 770, 36: 820, 38: 870, 40: 920, 42: 1150 } },
      { name: 'Black Stripe', priceBySize: { 22: 570, 24: 610, 26: 640, 28: 660, 30: 690, 32: 720, 34: 770, 36: 820, 38: 870, 40: 920, 42: 1150 } },
    ],
  },
  {
    id: 3,
    name: 'Green Sweater',
    color: 'Green',
    category: 'Sweater',
    imageName: 'green-sweater.jpg',
    accent: '#4b7c5b',
    detail: 'Rich green texture inspired by winter forests.',
    material: 'Cashmere blend',
    stripeStyles: [
      { name: 'Plain', priceBySize: { 22: 550, 24: 590, 26: 620, 28: 640, 30: 670, 32: 700, 34: 750, 36: 800, 38: 850, 40: 900, 42: 1100 } },
      { name: 'Open', priceBySize: { 22: 800, 24: 850, 26: 900, 28: 950, 30: 1000, 32: 1050, 34: 1150, 36: 1250, 38: 1350, 40: 1450, 42: 1550 } },
      { name: 'White Stripe', priceBySize: { 22: 570, 24: 610, 26: 640, 28: 660, 30: 690, 32: 720, 34: 770, 36: 820, 38: 870, 40: 920, 42: 1150 } },
      { name: 'Sky Blue Stripe', priceBySize: { 22: 570, 24: 610, 26: 640, 28: 660, 30: 690, 32: 720, 34: 770, 36: 820, 38: 870, 40: 920, 42: 1150 } },
      { name: 'Navy Blue Stripe', priceBySize: { 22: 570, 24: 610, 26: 640, 28: 660, 30: 690, 32: 720, 34: 770, 36: 820, 38: 870, 40: 920, 42: 1150 } },
      { name: 'Black Stripe', priceBySize: { 22: 570, 24: 610, 26: 640, 28: 660, 30: 690, 32: 720, 34: 770, 36: 820, 38: 870, 40: 920, 42: 1150 } },
    ],
  },
  {
    id: 4,
    name: 'Black Sweater',
    color: 'Black',
    category: 'Sweater',
    imageName: 'black-sweater.jpg',
    accent: '#1f2937',
    detail: 'Minimal, sleek, and perfectly polished.',
    material: 'Premium knit cotton',
    stripeStyles: [
      { name: 'Plain', priceBySize: { 22: 550, 24: 590, 26: 620, 28: 640, 30: 670, 32: 700, 34: 750, 36: 800, 38: 850, 40: 900, 42: 1100 } },
      { name: 'Open', priceBySize: { 22: 800, 24: 850, 26: 900, 28: 950, 30: 1000, 32: 1050, 34: 1150, 36: 1250, 38: 1350, 40: 1450, 42: 1550 } },
      { name: 'White Stripe', priceBySize: { 22: 570, 24: 610, 26: 640, 28: 660, 30: 690, 32: 720, 34: 770, 36: 820, 38: 870, 40: 920, 42: 1150 } },
      { name: 'Sky Blue Stripe', priceBySize: { 22: 570, 24: 610, 26: 640, 28: 660, 30: 690, 32: 720, 34: 770, 36: 820, 38: 870, 40: 920, 42: 1150 } },
      { name: 'Navy Blue Stripe', priceBySize: { 22: 570, 24: 610, 26: 640, 28: 660, 30: 690, 32: 720, 34: 770, 36: 820, 38: 870, 40: 920, 42: 1150 } },
      { name: 'Black Stripe', priceBySize: { 22: 570, 24: 610, 26: 640, 28: 660, 30: 690, 32: 720, 34: 770, 36: 820, 38: 870, 40: 920, 42: 1150 } },
    ],
  },
  {
    id: 5,
    name: 'Navy Blue Sweater',
    color: 'Navy Blue',
    category: 'Sweater',
    imageName: 'navy-blue-sweater.jpg',
    accent: '#1d4ed8',
    detail: 'Deep navy knit for a strong, polished school look.',
    material: 'Soft cotton blend',
    stripeStyles: [
      { name: 'Plain', priceBySize: { 22: 550, 24: 590, 26: 620, 28: 640, 30: 670, 32: 700, 34: 750, 36: 800, 38: 850, 40: 900, 42: 1100 } },
      { name: 'Open', priceBySize: { 22: 800, 24: 850, 26: 900, 28: 950, 30: 1000, 32: 1050, 34: 1150, 36: 1250, 38: 1350, 40: 1450, 42: 1550 } },
      { name: 'White Stripe', priceBySize: { 22: 570, 24: 610, 26: 640, 28: 660, 30: 690, 32: 720, 34: 770, 36: 820, 38: 870, 40: 920, 42: 1150 } },
      { name: 'Sky Blue Stripe', priceBySize: { 22: 570, 24: 610, 26: 640, 28: 660, 30: 690, 32: 720, 34: 770, 36: 820, 38: 870, 40: 920, 42: 1150 } },
      { name: 'Navy Blue Stripe', priceBySize: { 22: 570, 24: 610, 26: 640, 28: 660, 30: 690, 32: 720, 34: 770, 36: 820, 38: 870, 40: 920, 42: 1150 } },
      { name: 'Black Stripe', priceBySize: { 22: 570, 24: 610, 26: 640, 28: 660, 30: 690, 32: 720, 34: 770, 36: 820, 38: 870, 40: 920, 42: 1150 } },
    ],
  },
  {
    id: 6,
    name: 'Red Sweater',
    color: 'Red',
    category: 'Sweater',
    imageName: 'red-sweater.jpg',
    accent: '#dc2626',
    detail: 'Bold red comfort with a confident, energetic finish.',
    material: 'Premium knit cotton',
    stripeStyles: [
      { name: 'Plain', priceBySize: { 22: 550, 24: 590, 26: 620, 28: 640, 30: 670, 32: 700, 34: 750, 36: 800, 38: 850, 40: 900, 42: 1100 } },
      { name: 'Open', priceBySize: { 22: 800, 24: 850, 26: 900, 28: 950, 30: 1000, 32: 1050, 34: 1150, 36: 1250, 38: 1350, 40: 1450, 42: 1550 } },
      { name: 'White Stripe', priceBySize: { 22: 570, 24: 610, 26: 640, 28: 660, 30: 690, 32: 720, 34: 770, 36: 820, 38: 870, 40: 920, 42: 1150 } },
      { name: 'Sky Blue Stripe', priceBySize: { 22: 570, 24: 610, 26: 640, 28: 660, 30: 690, 32: 720, 34: 770, 36: 820, 38: 870, 40: 920, 42: 1150 } },
      { name: 'Navy Blue Stripe', priceBySize: { 22: 570, 24: 610, 26: 640, 28: 660, 30: 690, 32: 720, 34: 770, 36: 820, 38: 870, 40: 920, 42: 1150 } },
      { name: 'Black Stripe', priceBySize: { 22: 570, 24: 610, 26: 640, 28: 660, 30: 690, 32: 720, 34: 770, 36: 820, 38: 870, 40: 920, 42: 1150 } },
    ],
  },
  {
    id: 7,
    name: 'White Short-Sleeved',
    color: 'White',
    category: 'Sweater',
    imageName: 'white-short.jpg',
    accent: '#f8f8f4',
    detail: 'Short-sleeved school sweater with a clean, breathable fit.',
    material: 'Lightweight merino blend',
    stripeStyles: [
      { name: 'Plain', priceBySize: { 22: 510, 24: 550, 26: 580, 28: 600, 30: 630, 32: 660, 34: 710, 36: 760, 38: 810, 40: 860, 42: 1050 } },
      { name: 'Open', priceBySize: { 22: 530, 24: 570, 26: 600, 28: 620, 30: 650, 32: 680, 34: 730, 36: 780, 38: 830, 40: 880, 42: 1080 } },
      { name: 'White Stripe', priceBySize: { 22: 530, 24: 570, 26: 600, 28: 620, 30: 650, 32: 680, 34: 730, 36: 780, 38: 830, 40: 880, 42: 1080 } },
      { name: 'Sky Blue Stripe', priceBySize: { 22: 530, 24: 570, 26: 600, 28: 620, 30: 650, 32: 680, 34: 730, 36: 780, 38: 830, 40: 880, 42: 1080 } },
      { name: 'Navy Blue Stripe', priceBySize: { 22: 530, 24: 570, 26: 600, 28: 620, 30: 650, 32: 680, 34: 730, 36: 780, 38: 830, 40: 880, 42: 1080 } },
      { name: 'Black Stripe', priceBySize: { 22: 530, 24: 570, 26: 600, 28: 620, 30: 650, 32: 680, 34: 730, 36: 780, 38: 830, 40: 880, 42: 1080 } },
    ],
  },
  {
    id: 8,
    name: 'Blue Short-Sleeved',
    color: 'Blue',
    category: 'Sweater',
    imageName: 'blue-short.jpg',
    accent: '#5f8fc3',
    detail: 'Cool blue short-sleeved sweater made for active school days.',
    material: 'Soft cotton blend',
    stripeStyles: [
      { name: 'Plain', priceBySize: { 22: 510, 24: 550, 26: 580, 28: 600, 30: 630, 32: 660, 34: 710, 36: 760, 38: 810, 40: 860, 42: 1050 } },
      { name: 'Open', priceBySize: { 22: 530, 24: 570, 26: 600, 28: 620, 30: 650, 32: 680, 34: 730, 36: 780, 38: 830, 40: 880, 42: 1080 } },
      { name: 'White Stripe', priceBySize: { 22: 530, 24: 570, 26: 600, 28: 620, 30: 650, 32: 680, 34: 730, 36: 780, 38: 830, 40: 880, 42: 1080 } },
      { name: 'Sky Blue Stripe', priceBySize: { 22: 530, 24: 570, 26: 600, 28: 620, 30: 650, 32: 680, 34: 730, 36: 780, 38: 830, 40: 880, 42: 1080 } },
      { name: 'Navy Blue Stripe', priceBySize: { 22: 530, 24: 570, 26: 600, 28: 620, 30: 650, 32: 680, 34: 730, 36: 780, 38: 830, 40: 880, 42: 1080 } },
      { name: 'Black Stripe', priceBySize: { 22: 530, 24: 570, 26: 600, 28: 620, 30: 650, 32: 680, 34: 730, 36: 780, 38: 830, 40: 880, 42: 1080 } },
    ],
  },
  {
    id: 9,
    name: 'Green Short-Sleeved',
    color: 'Green',
    category: 'Sweater',
    imageName: 'green-short.jpg',
    accent: '#4b7c5b',
    detail: 'Light green short-sleeve sweater for easy layering.',
    material: 'Cashmere blend',
    stripeStyles: [
      { name: 'Plain', priceBySize: { 22: 510, 24: 550, 26: 580, 28: 600, 30: 630, 32: 660, 34: 710, 36: 760, 38: 810, 40: 860, 42: 1050 } },
      { name: 'Open', priceBySize: { 22: 530, 24: 570, 26: 600, 28: 620, 30: 650, 32: 680, 34: 730, 36: 780, 38: 830, 40: 880, 42: 1080 } },
      { name: 'White Stripe', priceBySize: { 22: 530, 24: 570, 26: 600, 28: 620, 30: 650, 32: 680, 34: 730, 36: 780, 38: 830, 40: 880, 42: 1080 } },
      { name: 'Sky Blue Stripe', priceBySize: { 22: 530, 24: 570, 26: 600, 28: 620, 30: 650, 32: 680, 34: 730, 36: 780, 38: 830, 40: 880, 42: 1080 } },
      { name: 'Navy Blue Stripe', priceBySize: { 22: 530, 24: 570, 26: 600, 28: 620, 30: 650, 32: 680, 34: 730, 36: 780, 38: 830, 40: 880, 42: 1080 } },
      { name: 'Black Stripe', priceBySize: { 22: 530, 24: 570, 26: 600, 28: 620, 30: 650, 32: 680, 34: 730, 36: 780, 38: 830, 40: 880, 42: 1080 } },
    ],
  },
  {
    id: 10,
    name: 'Black Short-Sleeved',
    color: 'Black',
    category: 'Sweater',
    imageName: 'black-short.jpg',
    accent: '#1f2937',
    detail: 'Short-sleeved black sweater with school-ready polish.',
    material: 'Premium knit cotton',
    stripeStyles: [
      { name: 'Plain', priceBySize: { 22: 510, 24: 550, 26: 580, 28: 600, 30: 630, 32: 660, 34: 710, 36: 760, 38: 810, 40: 860, 42: 1050 } },
      { name: 'Open', priceBySize: { 22: 530, 24: 570, 26: 600, 28: 620, 30: 650, 32: 680, 34: 730, 36: 780, 38: 830, 40: 880, 42: 1080 } },
      { name: 'White Stripe', priceBySize: { 22: 530, 24: 570, 26: 600, 28: 620, 30: 650, 32: 680, 34: 730, 36: 780, 38: 830, 40: 880, 42: 1080 } },
      { name: 'Sky Blue Stripe', priceBySize: { 22: 530, 24: 570, 26: 600, 28: 620, 30: 650, 32: 680, 34: 730, 36: 780, 38: 830, 40: 880, 42: 1080 } },
      { name: 'Navy Blue Stripe', priceBySize: { 22: 530, 24: 570, 26: 600, 28: 620, 30: 650, 32: 680, 34: 730, 36: 780, 38: 830, 40: 880, 42: 1080 } },
      { name: 'Black Stripe', priceBySize: { 22: 530, 24: 570, 26: 600, 28: 620, 30: 650, 32: 680, 34: 730, 36: 780, 38: 830, 40: 880, 42: 1080 } },
    ],
  },
  {
    id: 11,
    name: 'Navy Blue Short-Sleeved',
    color: 'Navy Blue',
    category: 'Sweater',
    imageName: 'navy-blue-short.jpg',
    accent: '#1d4ed8',
    detail: 'Navy blue short-sleeve sweater made for school comfort.',
    material: 'Soft cotton blend',
    stripeStyles: [
      { name: 'Plain', priceBySize: { 22: 510, 24: 550, 26: 580, 28: 600, 30: 630, 32: 660, 34: 710, 36: 760, 38: 810, 40: 860, 42: 1050 } },
      { name: 'Open', priceBySize: { 22: 530, 24: 570, 26: 600, 28: 620, 30: 650, 32: 680, 34: 730, 36: 780, 38: 830, 40: 880, 42: 1080 } },
      { name: 'White Stripe', priceBySize: { 22: 530, 24: 570, 26: 600, 28: 620, 30: 650, 32: 680, 34: 730, 36: 780, 38: 830, 40: 880, 42: 1080 } },
      { name: 'Sky Blue Stripe', priceBySize: { 22: 530, 24: 570, 26: 600, 28: 620, 30: 650, 32: 680, 34: 730, 36: 780, 38: 830, 40: 880, 42: 1080 } },
      { name: 'Navy Blue Stripe', priceBySize: { 22: 530, 24: 570, 26: 600, 28: 620, 30: 650, 32: 680, 34: 730, 36: 780, 38: 830, 40: 880, 42: 1080 } },
      { name: 'Black Stripe', priceBySize: { 22: 530, 24: 570, 26: 600, 28: 620, 30: 650, 32: 680, 34: 730, 36: 780, 38: 830, 40: 880, 42: 1080 } },
    ],
  },
  {
    id: 12,
    name: 'Red Short-Sleeved',
    color: 'Red',
    category: 'Sweater',
    imageName: 'red-short.jpg',
    accent: '#dc2626',
    detail: 'Red short-sleeved sweater with energetic school style.',
    material: 'Premium knit cotton',
    stripeStyles: [
      { name: 'Plain', priceBySize: { 22: 510, 24: 550, 26: 580, 28: 600, 30: 630, 32: 660, 34: 710, 36: 760, 38: 810, 40: 860, 42: 1050 } },
      { name: 'Open', priceBySize: { 22: 530, 24: 570, 26: 600, 28: 620, 30: 650, 32: 680, 34: 730, 36: 780, 38: 830, 40: 880, 42: 1080 } },
      { name: 'White Stripe', priceBySize: { 22: 530, 24: 570, 26: 600, 28: 620, 30: 650, 32: 680, 34: 730, 36: 780, 38: 830, 40: 880, 42: 1080 } },
      { name: 'Sky Blue Stripe', priceBySize: { 22: 530, 24: 570, 26: 600, 28: 620, 30: 650, 32: 680, 34: 730, 36: 780, 38: 830, 40: 880, 42: 1080 } },
      { name: 'Navy Blue Stripe', priceBySize: { 22: 530, 24: 570, 26: 600, 28: 620, 30: 650, 32: 680, 34: 730, 36: 780, 38: 830, 40: 880, 42: 1080 } },
      { name: 'Black Stripe', priceBySize: { 22: 530, 24: 570, 26: 600, 28: 620, 30: 650, 32: 680, 34: 730, 36: 780, 38: 830, 40: 880, 42: 1080 } },
    ],
  },
  {
    id: 13,
    name: 'Brown Sweater',
    color: 'Brown',
    category: 'Sweater',
    imageName: 'brown-sweater.jpg',
    accent: '#78350f',
    detail: 'A warm, earthy brown for a classic school look.',
    material: '100% merino wool',
    stripeStyles: [
      { name: 'Plain', priceBySize: { 22: 550, 24: 590, 26: 620, 28: 640, 30: 670, 32: 700, 34: 750, 36: 800, 38: 850, 40: 900, 42: 1100 } },
      { name: 'Open', priceBySize: { 22: 800, 24: 850, 26: 900, 28: 950, 30: 1000, 32: 1050, 34: 1150, 36: 1250, 38: 1350, 40: 1450, 42: 1550 } },
      { name: 'White Stripe', priceBySize: { 22: 570, 24: 610, 26: 640, 28: 660, 30: 690, 32: 720, 34: 770, 36: 820, 38: 870, 40: 920, 42: 1150 } },
      { name: 'Sky Blue Stripe', priceBySize: { 22: 570, 24: 610, 26: 640, 28: 660, 30: 690, 32: 720, 34: 770, 36: 820, 38: 870, 40: 920, 42: 1150 } },
      { name: 'Navy Blue Stripe', priceBySize: { 22: 570, 24: 610, 26: 640, 28: 660, 30: 690, 32: 720, 34: 770, 36: 820, 38: 870, 40: 920, 42: 1150 } },
      { name: 'Black Stripe', priceBySize: { 22: 570, 24: 610, 26: 640, 28: 660, 30: 690, 32: 720, 34: 770, 36: 820, 38: 870, 40: 920, 42: 1150 } },
    ],
  },
  {
    id: 14,
    name: 'Grey Sweater',
    color: 'Grey',
    category: 'Sweater',
    imageName: 'grey-sweater.jpg',
    accent: '#6b7280',
    detail: 'A versatile and modern grey for any school uniform.',
    material: 'Cotton blend',
    stripeStyles: [
      { name: 'Plain', priceBySize: { 22: 550, 24: 590, 26: 620, 28: 640, 30: 670, 32: 700, 34: 750, 36: 800, 38: 850, 40: 900, 42: 1100 } },
      { name: 'Open', priceBySize: { 22: 800, 24: 850, 26: 900, 28: 950, 30: 1000, 32: 1050, 34: 1150, 36: 1250, 38: 1350, 40: 1450, 42: 1550 } },
      { name: 'White Stripe', priceBySize: { 22: 570, 24: 610, 26: 640, 28: 660, 30: 690, 32: 720, 34: 770, 36: 820, 38: 870, 40: 920, 42: 1150 } },
      { name: 'Sky Blue Stripe', priceBySize: { 22: 570, 24: 610, 26: 640, 28: 660, 30: 690, 32: 720, 34: 770, 36: 820, 38: 870, 40: 920, 42: 1150 } },
      { name: 'Navy Blue Stripe', priceBySize: { 22: 570, 24: 610, 26: 640, 28: 660, 30: 690, 32: 720, 34: 770, 36: 820, 38: 870, 40: 920, 42: 1150 } },
      { name: 'Black Stripe', priceBySize: { 22: 570, 24: 610, 26: 640, 28: 660, 30: 690, 32: 720, 34: 770, 36: 820, 38: 870, 40: 920, 42: 1150 } },
    ],
  },
  {
    id: 15,
    name: 'Maroon Sweater',
    color: 'Maroon',
    category: 'Sweater',
    imageName: 'maroon-sweater.jpg',
    accent: '#881337',
    detail: 'A deep and rich maroon for a distinguished look.',
    material: 'Premium knit cotton',
    stripeStyles: [
      { name: 'Plain', priceBySize: { 22: 550, 24: 590, 26: 620, 28: 640, 30: 670, 32: 700, 34: 750, 36: 800, 38: 850, 40: 900, 42: 1100 } },
      { name: 'Open', priceBySize: { 22: 800, 24: 850, 26: 900, 28: 950, 30: 1000, 32: 1050, 34: 1150, 36: 1250, 38: 1350, 40: 1450, 42: 1550 } },
      { name: 'White Stripe', priceBySize: { 22: 570, 24: 610, 26: 640, 28: 660, 30: 690, 32: 720, 34: 770, 36: 820, 38: 870, 40: 920, 42: 1150 } },
      { name: 'Sky Blue Stripe', priceBySize: { 22: 570, 24: 610, 26: 640, 28: 660, 30: 690, 32: 720, 34: 770, 36: 820, 38: 870, 40: 920, 42: 1150 } },
      { name: 'Navy Blue Stripe', priceBySize: { 22: 570, 24: 610, 26: 640, 28: 660, 30: 690, 32: 720, 34: 770, 36: 820, 38: 870, 40: 920, 42: 1150 } },
      { name: 'Black Stripe', priceBySize: { 22: 570, 24: 610, 26: 640, 28: 660, 30: 690, 32: 720, 34: 770, 36: 820, 38: 870, 40: 920, 42: 1150 } },
    ],
  },
  {
    id: 16,
    name: 'Brown Short-Sleeved',
    color: 'Brown',
    category: 'Sweater',
    imageName: 'brown-short.jpg',
    accent: '#78350f',
    detail: 'A warm, earthy brown for a classic school look.',
    material: 'Lightweight merino blend',
    stripeStyles: [
      { name: 'Plain', priceBySize: { 22: 510, 24: 550, 26: 580, 28: 600, 30: 630, 32: 660, 34: 710, 36: 760, 38: 810, 40: 860, 42: 1050 } },
      { name: 'Open', priceBySize: { 22: 530, 24: 570, 26: 600, 28: 620, 30: 650, 32: 680, 34: 730, 36: 780, 38: 830, 40: 880, 42: 1080 } },
      { name: 'White Stripe', priceBySize: { 22: 530, 24: 570, 26: 600, 28: 620, 30: 650, 32: 680, 34: 730, 36: 780, 38: 830, 40: 880, 42: 1080 } },
      { name: 'Sky Blue Stripe', priceBySize: { 22: 530, 24: 570, 26: 600, 28: 620, 30: 650, 32: 680, 34: 730, 36: 780, 38: 830, 40: 880, 42: 1080 } },
      { name: 'Navy Blue Stripe', priceBySize: { 22: 530, 24: 570, 26: 600, 28: 620, 30: 650, 32: 680, 34: 730, 36: 780, 38: 830, 40: 880, 42: 1080 } },
      { name: 'Black Stripe', priceBySize: { 22: 530, 24: 570, 26: 600, 28: 620, 30: 650, 32: 680, 34: 730, 36: 780, 38: 830, 40: 880, 42: 1080 } },
    ],
  },
  {
    id: 17,
    name: 'Grey Short-Sleeved',
    color: 'Grey',
    category: 'Sweater',
    imageName: 'grey-short.jpg',
    accent: '#6b7280',
    detail: 'A versatile and modern grey for any school uniform.',
    material: 'Soft cotton blend',
    stripeStyles: [
      { name: 'Plain', priceBySize: { 22: 510, 24: 550, 26: 580, 28: 600, 30: 630, 32: 660, 34: 710, 36: 760, 38: 810, 40: 860, 42: 1050 } },
      { name: 'Open', priceBySize: { 22: 530, 24: 570, 26: 600, 28: 620, 30: 650, 32: 680, 34: 730, 36: 780, 38: 830, 40: 880, 42: 1080 } },
      { name: 'White Stripe', priceBySize: { 22: 530, 24: 570, 26: 600, 28: 620, 30: 650, 32: 680, 34: 730, 36: 780, 38: 830, 40: 880, 42: 1080 } },
      { name: 'Sky Blue Stripe', priceBySize: { 22: 530, 24: 570, 26: 600, 28: 620, 30: 650, 32: 680, 34: 730, 36: 780, 38: 830, 40: 880, 42: 1080 } },
      { name: 'Navy Blue Stripe', priceBySize: { 22: 530, 24: 570, 26: 600, 28: 620, 30: 650, 32: 680, 34: 730, 36: 780, 38: 830, 40: 880, 42: 1080 } },
      { name: 'Black Stripe', priceBySize: { 22: 530, 24: 570, 26: 600, 28: 620, 30: 650, 32: 680, 34: 730, 36: 780, 38: 830, 40: 880, 42: 1080 } },
    ],
  },
  {
    id: 18,
    name: 'Maroon Short-Sleeved',
    color: 'Maroon',
    category: 'Sweater',
    imageName: 'maroon-short.jpg',
    accent: '#881337',
    detail: 'A deep and rich maroon for a distinguished look.',
    material: 'Premium knit cotton',
    stripeStyles: [
      { name: 'Plain', priceBySize: { 22: 510, 24: 550, 26: 580, 28: 600, 30: 630, 32: 660, 34: 710, 36: 760, 38: 810, 40: 860, 42: 1050 } },
      { name: 'Open', priceBySize: { 22: 530, 24: 570, 26: 600, 28: 620, 30: 650, 32: 680, 34: 730, 36: 780, 38: 830, 40: 880, 42: 1080 } },
      { name: 'White Stripe', priceBySize: { 22: 530, 24: 570, 26: 600, 28: 620, 30: 650, 32: 680, 34: 730, 36: 780, 38: 830, 40: 880, 42: 1080 } },
      { name: 'Sky Blue Stripe', priceBySize: { 22: 530, 24: 570, 26: 600, 28: 620, 30: 650, 32: 680, 34: 730, 36: 780, 38: 830, 40: 880, 42: 1080 } },
      { name: 'Navy Blue Stripe', priceBySize: { 22: 530, 24: 570, 26: 600, 28: 620, 30: 650, 32: 680, 34: 730, 36: 780, 38: 830, 40: 880, 42: 1080 } },
      { name: 'Black Stripe', priceBySize: { 22: 530, 24: 570, 26: 600, 28: 620, 30: 650, 32: 680, 34: 730, 36: 780, 38: 830, 40: 880, 42: 1080 } },
    ],
  },
  {
    id: 19,
    name: 'School Socks',
    color: 'Grey',
    category: 'Accessory',
    imageName: 'school-socks.jpg',
    accent: '#6b7280',
    detail: 'Comfortable and durable socks for everyday school wear.',
    material: 'Cotton Blend',
    sizes: ['S', 'M', 'L', 'XL'],
    stripeStyles: [
      { name: 'Plain', price: 200 },
    ],
  },
  {
    id: 22,
    name: 'Red School Tracksuit',
    color: 'Red',
    category: 'Tracksuit',
    imageName: 'red-tracksuit.jpg',
    accent: '#dc2626',
    detail: 'Warm and comfortable tracksuit for sports and activities.',
    material: 'Fleece Blend',
    sizes: ['22','24','26','28','30','32','34','36','38','40','42'],
    stripeStyles: [
      { name: 'Plain', priceBySize: { 22: 1200, 24: 1250, 26: 1300, 28: 1350, 30: 1400, 32: 1450, 34: 1500, 36: 1550, 38: 1600, 40: 1650, 42: 1700 } },
    ],
  },
  {
    id: 23,
    name: 'Sky Blue School Tracksuit',
    color: 'Sky Blue',
    category: 'Tracksuit',
    imageName: 'sky-blue-tracksuit.jpg',
    accent: '#87ceeb', // A common hex for Sky Blue
    detail: 'Warm and comfortable tracksuit for sports and activities.',
    material: 'Fleece Blend',
    sizes: ['22','24','26','28','30','32','34','36','38','40','42'],
    stripeStyles: [
      { name: 'Plain', priceBySize: { 22: 1200, 24: 1250, 26: 1300, 28: 1350, 30: 1400, 32: 1450, 34: 1500, 36: 1550, 38: 1600, 40: 1650, 42: 1700 } },
    ],
  },
  {
    id: 24,
    name: 'Navy Blue School Tracksuit',
    color: 'Navy Blue',
    category: 'Tracksuit',
    imageName: 'navy-blue-tracksuit.jpg',
    accent: '#1d4ed8',
    detail: 'Warm and comfortable tracksuit for sports and activities.',
    material: 'Fleece Blend',
    sizes: ['22','24','26','28','30','32','34','36','38','40','42'],
    stripeStyles: [
      { name: 'Plain', priceBySize: { 22: 1200, 24: 1250, 26: 1300, 28: 1350, 30: 1400, 32: 1450, 34: 1500, 36: 1550, 38: 1600, 40: 1650, 42: 1700 } },
    ],
  },
  {
    id: 25,
    name: 'Yellow School Tracksuit',
    color: 'Yellow',
    category: 'Tracksuit',
    imageName: 'yellow-tracksuit.jpg',
    accent: '#facc15', // Tailwind yellow-400
    detail: 'Warm and comfortable tracksuit for sports and activities.',
    material: 'Fleece Blend',
    sizes: ['22','24','26','28','30','32','34','36','38','40','42'],
    stripeStyles: [
      { name: 'Plain', priceBySize: { 22: 1200, 24: 1250, 26: 1300, 28: 1350, 30: 1400, 32: 1450, 34: 1500, 36: 1550, 38: 1600, 40: 1650, 42: 1700 } },
    ],
  },
  {
    id: 26,
    name: 'Black School Tracksuit',
    color: 'Black',
    category: 'Tracksuit',
    imageName: 'black-tracksuit.jpg',
    accent: '#1f2937',
    detail: 'Warm and comfortable tracksuit for sports and activities.',
    material: 'Fleece Blend',
    sizes: ['22','24','26','28','30','32','34','36','38','40','42'],
    stripeStyles: [
      { name: 'Plain', priceBySize: { 22: 1200, 24: 1250, 26: 1300, 28: 1350, 30: 1400, 32: 1450, 34: 1500, 36: 1550, 38: 1600, 40: 1650, 42: 1700 } },
    ],
  },
  {
    id: 27,
    name: 'Grey School Tracksuit',
    color: 'Grey',
    category: 'Tracksuit',
    imageName: 'grey-tracksuit.jpg',
    accent: '#6b7280',
    detail: 'Warm and comfortable tracksuit for sports and activities.',
    material: 'Fleece Blend',
    sizes: ['22','24','26','28','30','32','34','36','38','40','42'],
    stripeStyles: [
      { name: 'Plain', priceBySize: { 22: 1200, 24: 1250, 26: 1300, 28: 1350, 30: 1400, 32: 1450, 34: 1500, 36: 1550, 38: 1600, 40: 1650, 42: 1700 } },
    ],
  },
  {
    id: 29, // Corrected ID for Green Tracksuit
    name: 'Green School Tracksuit',
    color: 'Green',
    category: 'Tracksuit',
    imageName: 'green-tracksuit.jpg',
    accent: '#4b7c5b',
    detail: 'Warm and comfortable tracksuit for sports and activities.',
    material: 'Fleece Blend',
    sizes: ['22','24','26','28','30','32','34','36','38','40','42'],
    stripeStyles: [
      { name: 'Plain', priceBySize: { 22: 1200, 24: 1250, 26: 1300, 28: 1350, 30: 1400, 32: 1450, 34: 1500, 36: 1550, 38: 1600, 40: 1650, 42: 1700 } },
    ],
  },
  {
    id: 28,
    name: 'Dark Green School Tracksuit',
    color: 'Dark Green',
    category: 'Tracksuit',
    imageName: 'dark-green-tracksuit.jpg',
    accent: '#065f46',
    detail: 'Warm and comfortable tracksuit for sports and activities.',
    material: 'Fleece Blend',
    sizes: ['22','24','26','28','30','32','34','36','38','40','42'],
    stripeStyles: [
      { name: 'Plain', priceBySize: { 22: 1200, 24: 1250, 26: 1300, 28: 1350, 30: 1400, 32: 1450, 34: 1500, 36: 1550, 38: 1600, 40: 1650, 42: 1700 } },
    ],
  },
  {
    id: 21,
    name: 'School Tie',
    color: 'Red',
    category: 'Accessory',
    imageName: 'school-tie.jpg',
    accent: '#dc2626',
    detail: 'A smart, classic tie to complete the school uniform.',
    material: 'Polyester',
    sizes: ['One Size'],
    stripeStyles: [
      { name: 'Striped', price: 250 },
    ],
  },
  {
    id: 30,
    name: 'Red PE Shirt',
    color: 'Red',
    category: 'PE Kit',
    imageName: 'red-pe-shirt.jpg',
    accent: '#ef4444',
    detail: 'A breathable PE shirt for sports and activities.',
    material: 'Polyester Blend',
    sizes: ['S', 'M', 'L', 'XL'],
    stripeStyles: [
      { name: 'Plain', price: 450 },
    ],
  },
  {
    id: 31,
    name: 'Yellow PE Shirt',
    color: 'Yellow',
    category: 'PE Kit',
    imageName: 'yellow-pe-shirt.jpg',
    accent: '#facc15',
    detail: 'A breathable PE shirt for sports and activities.',
    material: 'Polyester Blend',
    sizes: ['S', 'M', 'L', 'XL'],
    stripeStyles: [
      { name: 'Plain', price: 450 },
    ],
  },
  {
    id: 32,
    name: 'Blue PE Shirt',
    color: 'Blue',
    category: 'PE Kit',
    imageName: 'blue-pe-shirt.jpg',
    accent: '#3b82f6',
    detail: 'A breathable PE shirt for sports and activities.',
    material: 'Polyester Blend',
    sizes: ['S', 'M', 'L', 'XL'],
    stripeStyles: [
      { name: 'Plain', price: 450 },
    ],
  },
];

const productGrid = document.getElementById('product-grid');
const cartCount = document.getElementById('cart-count');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const checkoutMessage = document.getElementById('checkout-message');
const checkoutForm = document.getElementById('checkout-form');
const filterButtons = document.querySelectorAll('.filter');
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.getElementById('nav-links');
const modal = document.getElementById('product-modal');
const modalContent = document.getElementById('modal-content'); // Restored modalContent
const modalClose = document.getElementById('modal-close');

let activeColor = 'all';
let cart = [];
let products = [];

const SIZE_OPTIONS = ['22','24','26','28','30','32','34','36','38','40','42'];

function getVariantPrice(sweater, styleName = 'Plain', sizeName = '22') {
  const normalizedStyleName = (styleName || 'Plain').toString().trim();
  const plainStyle = sweater.stripeStyles.find((style) => style.name === 'Plain') || sweater.stripeStyles[0];
  const selectedStyle = sweater.stripeStyles.find((style) => style.name === normalizedStyleName) || plainStyle;
  const selectedSize = sizeName?.toString();

  // Handle simple, non-variable pricing (for socks, ties, etc.)
  if (selectedStyle.price) {
    return selectedStyle.price;
  }

  if (selectedStyle.priceBySize && selectedSize in selectedStyle.priceBySize) {
    return selectedStyle.priceBySize[selectedSize];
  }

  const basePrice = plainStyle.priceBySize[22] ?? Object.values(plainStyle.priceBySize)[0];
  const sizeAdjustments = {
    22: 0,
    24: 10,
    26: 20,
    28: 30,
    30: 40,
    32: 50,
    34: 60,
    36: 70,
    38: 80,
    40: 90,
    42: 100,
  };
  const sizeAdjustment = sizeAdjustments[selectedSize] || 0;

  if (normalizedStyleName.toLowerCase() === 'plain') {
    return basePrice + sizeAdjustment;
  }

  return basePrice + 20 + sizeAdjustment;
}

function getLowestPrice(sweater) {
  return Math.min(...sweater.stripeStyles.flatMap((style) => Object.values(style.priceBySize)));
}

function renderProducts() {
  const normalizedActiveColor = activeColor.toLowerCase();
  const baseProducts = Array.isArray(products) ? products : [];
  const visibleProducts = baseProducts.filter((item) => {
    if (!item || !item.color) return false;
    if (normalizedActiveColor === 'all') return true;
    // Allow filtering by category or color
    return (
      item.color.toLowerCase() === normalizedActiveColor ||
      item.category?.toLowerCase() === normalizedActiveColor
    );
  });

  productGrid.innerHTML = visibleProducts
    .map((sweater) => {
      const defaultStyle = sweater.stripeStyles[0].name;
      const defaultSize = '22';
      const defaultPrice = getVariantPrice(sweater, defaultStyle, defaultSize);
      return `
        <article class="card">
          <div class="card-visual" style="background: linear-gradient(145deg, ${sweater.accent}, #e5e7eb);">
            <img class="card-img" src="images/${sweater.imageName}" alt="${sweater.name}" onerror="console.error('Image not found for card:', this.src); this.style.display='none';" />
          </div>
          <h3>${sweater.name}</h3>
          <p>${sweater.detail}</p>
          <div class="variant-controls compact">
            <label>
              ${sweater.stripeStyles.length > 1 ? `
                Style
                <select class="stripe-select" data-id="${sweater.id}">
                  ${sweater.stripeStyles.map((style) => `<option value="${style.name}">${style.name}</option>`).join('')}
                </select>` : ''}
            </label>
            <label>
              Size
              <select class="size-select" data-id="${sweater.id}">
                ${(sweater.sizes || SIZE_OPTIONS).map((size) => `<option value="${size}">${size}</option>`).join('')}
              </select>
            </label>
          </div>
          ${sweater.name.includes('Socks') ? `
            <div class="sock-preference">
              <label for="sock-pref-${sweater.id}">Sock Preference:</label>
              <textarea id="sock-pref-${sweater.id}" class="sock-preference-input" data-id="${sweater.id}" placeholder="e.g., 'Ankle length, white with blue stripes'"></textarea>
            </div>` : ''}
          ${!['PE Kit', 'Accessory'].includes(sweater.category) ? `
            <div class="badge-option">
              <input type="checkbox" class="badge-checkbox" data-id="${sweater.id}" />
              <label>Add school badge (+Ksh 150)</label>
            </div>` : ''}
          <div class="price-row">
            <span class="price" data-price-display="${sweater.id}">Ksh ${defaultPrice}</span>
            <div class="card-actions">
              <button class="detail-btn" data-action="details" data-id="${sweater.id}">Open</button>
              <button data-action="add" data-id="${sweater.id}">Add</button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

function renderCart() {
  if (cart.length === 0) {
    cartItems.innerHTML = 'Your selected sweaters will appear here.';
    cartTotal.textContent = 'Ksh 0';
    cartCount.textContent = '0';
    return;
  }

  cartItems.innerHTML = cart
    .map(
      (item) => `
        <div class="cart-item">
          <strong>${item.name}</strong>
          <span>${item.quantity} × Ksh ${item.price} • ${item.style} • ${item.size}${item.badge ? ' (w/ Badge)' : ''}${item.sockPreference ? ` • ${item.sockPreference}` : ''}</span>
        </div>
      `
    )
    .join('');

  const total = cart.reduce((sum, item) => sum + item.quantity * item.price, 0);
  cartTotal.textContent = `Ksh ${total}`;
  cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}

function addToCart(sweater, styleName = 'Plain', sizeName = '22', withBadge = false, sockPreference = '') {
  let price = getVariantPrice(sweater, styleName, sizeName);
  if (withBadge) price += 150;
  // Check for existing item including sock preference
  const existingItem = cart.find((item) => item.id === sweater.id && item.style === styleName && item.size === sizeName && item.badge === withBadge && item.sockPreference === sockPreference);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...sweater, quantity: 1, price, style: styleName, size: sizeName, badge: withBadge, sockPreference: sockPreference });
  }

  renderCart();
  checkoutMessage.textContent = `${sweater.name} (${styleName}, ${sizeName}) added to your bag.`;
}

function updateCardPrice(card, sweater) {
  const styleSelect = card.querySelector('.stripe-select');
  const sizeSelect = card.querySelector('.size-select');
  const priceLabel = card.querySelector('[data-price-display]');
  const badgeCheckbox = card.querySelector('.badge-checkbox');

  if (!styleSelect || !sizeSelect || !priceLabel) return;

  const selectedStyle = styleSelect.value;
  const selectedSize = sizeSelect.value;
  let price = getVariantPrice(sweater, selectedStyle, selectedSize);
  if (badgeCheckbox && badgeCheckbox.checked) {
    price += 150;
  }
  priceLabel.textContent = `Ksh ${price}`;
}

function openModal(sweater) {
  const defaultStyle = sweater.stripeStyles[0].name;
  const defaultSize = '22';
  const modalContent = document.getElementById('modal-content');
  modalContent.innerHTML = `
    <div class="card-visual" style="background: linear-gradient(145deg, ${sweater.accent}, #e5e7eb);">
      <img class="card-img" src="images/${sweater.imageName}" alt="${sweater.name}" onerror="console.error('Image not found for modal:', this.src); this.style.display='none';" />
    </div>
    <h3 id="modal-title">${sweater.name}</h3>
    <p>${sweater.detail}</p>
    <p><strong>Material:</strong> ${sweater.material}</p>
    <div class="variant-controls">
      ${sweater.stripeStyles.length > 1 ? `
        <label>
          Style
          <select id="style-select">
            ${sweater.stripeStyles.map((style) => `<option value="${style.name}">${style.name}</option>`).join('')}
          </select>
        </label>` : ''}
      <label>
        Size
        <select id="size-select">
          ${(sweater.sizes || SIZE_OPTIONS).map((size) => `<option value="${size}">${size}</option>`).join('')}
        </select>
      </label>
    </div>
    ${sweater.name.includes('Socks') ? `
      <div class="sock-preference">
        <label for="modal-sock-preference">Sock Preference:</label>
        <textarea id="modal-sock-preference" placeholder="e.g., 'Ankle length, white with blue stripes'"></textarea>
      </div>` : ''}
    ${!['PE Kit', 'Accessory'].includes(sweater.category) ? `
      <div class="badge-option">
        <input type="checkbox" id="badge-checkbox" />
        <label for="badge-checkbox">Add school badge (+Ksh 150)</label>
      </div>` : ''}
    <div class="price-row">
      <span class="price" id="variant-price">Ksh ${getVariantPrice(sweater, defaultStyle, defaultSize)}</span>
      <button data-action="add" data-id="${sweater.id}">Add to bag</button>
    </div>
  `;

  const styleSelect = modalContent.querySelector('#style-select');
  const sizeSelect = modalContent.querySelector('#size-select');
  const priceLabel = modalContent.querySelector('#variant-price');
  const badgeCheckbox = modalContent.querySelector('#badge-checkbox');

  const updatePrice = () => {
    const selectedStyle = styleSelect.value;
    const selectedSize = sizeSelect.value;
    let price = getVariantPrice(sweater, selectedStyle, selectedSize);
    if (badgeCheckbox && badgeCheckbox.checked) { // Check if badgeCheckbox exists before accessing .checked
      price += 150;
    }
    priceLabel.textContent = `Ksh ${price}`;
  };

  if (styleSelect) styleSelect.addEventListener('change', updatePrice);
  sizeSelect.addEventListener('change', updatePrice);
  if (badgeCheckbox) badgeCheckbox.addEventListener('change', updatePrice); // Add listener only if checkbox exists

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
}

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
}

async function initStore() {
  products = sweaterSeed;
  renderProducts();
  renderCart();
}

document.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button || !button.dataset.id) return;

  const sweater = products.find((item) => item.id === Number(button.dataset.id));
  if (!sweater) return;

  if (button.dataset.action === 'details') {
    openModal(sweater);
    return;
  }

  const card = button.closest('.card');
  const styleSelect = card?.querySelector('.stripe-select');
  const sizeSelect = card?.querySelector('.size-select');
  const badgeCheckbox = card?.querySelector('.badge-checkbox');
  const sockPreferenceInput = card?.querySelector('.sock-preference-input');
  addToCart(sweater, styleSelect?.value || 'Plain', sizeSelect?.value || '22', badgeCheckbox?.checked || false, sockPreferenceInput?.value || '');
});

document.addEventListener('change', (event) => {
  const select = event.target.closest('select');
  if (!select) return;

  const card = select.closest('.card');
  const sweater = products.find((item) => item.id === Number(select.dataset.id));
  if (sweater && card) {
    updateCardPrice(card, sweater);
  }
});

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');
    activeColor = (button.dataset.color || 'all').toLowerCase();
    renderProducts();
    productGrid.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

checkoutForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  if (cart.length === 0) {
    checkoutMessage.textContent = 'Add a sweater to continue.';
    return;
  }

  const formData = new FormData(checkoutForm);
  const order = {
    // The backend will now assign the final ID
    customerName: formData.get('name'),
    email: formData.get('email'),
    phone: formData.get('phone'),
    address: formData.get('address'),
    // Send a simplified version of the cart items to the backend
    items: cart.map(item => ({
      id: item.id,
      name: item.name,
      quantity: item.quantity,
      price: item.price,
      style: item.style,
      size: item.size,
      badge: item.badge,
      sockPreference: item.sockPreference || '', // Include sock preference
    })),
    total: cart.reduce((sum, item) => sum + item.quantity * item.price, 0),
    createdAt: new Date().toISOString(),
  };

  try {
    // This is where you would send the order to your backend.
    // The URL 'https://your-backend-api.com/orders' is a placeholder.
    const response = await fetch('http://127.0.0.1:3000/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(order),
    });

    if (response.ok) {
      // The order was successfully received by the server.
      checkoutMessage.textContent = 'Thank you! Your order has been placed successfully.';
      cart = [];
      renderCart();
      checkoutForm.reset();
    } else {
      // The server responded with an error.
      checkoutMessage.textContent = 'There was a problem placing your order. Please try again.';
    }
  } catch (error) {
    checkoutMessage.textContent = 'Unable to connect. Please check your internet connection and try again.';
    console.error('Order submission failed:', error);
  }
});

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

modal.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button || button.dataset.action !== 'add') return;
  const sweater = products.find((item) => item.id === Number(button.dataset.id));
  if (sweater) {
    const styleSelect = modalContent.querySelector('#style-select');
    const sizeSelect = modalContent.querySelector('#size-select');
    const badgeCheckbox = modalContent.querySelector('#badge-checkbox');
    const modalSockPreference = modalContent.querySelector('#modal-sock-preference');
    addToCart(sweater, styleSelect?.value || 'Plain', sizeSelect?.value || '22', badgeCheckbox?.checked || false, modalSockPreference?.value || '');
    closeModal();
  }
});

initStore();
