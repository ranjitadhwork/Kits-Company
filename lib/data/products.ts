export type ProductData = {
  id: string
  name: string
  slug: string
  line: 'gourmet' | 'everyday' | 'limited-edition'
  price: number
  description: string
  shortDescription: string
  image: string
  images?: string[]
  cookTime: string
  servings: number
  ingredients: string[]
  tags: string[]
  soldOut?: boolean
}

export const PRODUCTS: ProductData[] = [
  {
    id: 'prod_gourmet_1',
    name: 'Boccon Divino Tortellini',
    slug: 'boccon-divino-tortellini',
    line: 'gourmet',
    price: 32.00,
    description: '<p>Experience the peak of Italian pasta engineering with our signature Boccon Divino Tortellini. Each piece is hand-folded and stuffed with a rich blend of aged Parmigiano-Reggiano and premium prosciutto.</p>',
    shortDescription: 'Hand-folded gourmet tortellini with aged Parmigiano and prosciutto.',
    image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=800&auto=format&fit=crop',
    cookTime: '12 min',
    servings: 2,
    ingredients: ['Durum wheat semolina', 'Eggs', 'Prosciutto di Parma', 'Parmigiano-Reggiano', 'Nutmeg'],
    tags: ['gourmet', 'bestseller'],
  },
  {
    id: 'prod_everyday_1',
    name: 'Classic Spaghetti Carbonara Kit',
    slug: 'classic-spaghetti-carbonara',
    line: 'everyday',
    price: 24.00,
    description: '<p>The ultimate comfort food. Our Carbonara kit includes thick-cut guanciale, pecorino romano, and artisanal spaghetti that holds the sauce perfectly. Just add eggs!</p>',
    shortDescription: 'Authentic Roman carbonara kit with guanciale and pecorino.',
    image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?q=80&w=800&auto=format&fit=crop',
    cookTime: '10 min',
    servings: 2,
    ingredients: ['Spaghetti', 'Guanciale', 'Pecorino Romano', 'Black Pepper'],
    tags: ['everyday', 'classic'],
  },
  {
    id: 'prod_limited_1',
    name: 'Truffle Tagliatelle',
    slug: 'truffle-tagliatelle',
    line: 'limited-edition',
    price: 45.00,
    description: '<p>A seasonal delicacy. Fresh tagliatelle paired with a decadent black truffle butter sauce and shaved Umbrian truffles. Minimal preparation for maximal impact.</p>',
    shortDescription: 'Seasonal fresh tagliatelle with black truffle butter and shavings.',
    image: 'https://images.unsplash.com/photo-1556761223-4c4282c73f77?q=80&w=800&auto=format&fit=crop',
    cookTime: '8 min',
    servings: 2,
    ingredients: ['Tagliatelle', 'Black Truffle Butter', 'Fresh Black Truffle', 'Sea Salt'],
    tags: ['limited-edition', 'luxury'],
  }
]
