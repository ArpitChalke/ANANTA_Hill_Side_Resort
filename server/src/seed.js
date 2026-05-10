import dotenv from 'dotenv';
import { execute, initDb } from './db.js';

dotenv.config();

const dishes = [
  {
    name: 'Royal Thali',
    description: 'Curated regional favourites with chef-selected accompaniments.',
    price: 1899,
    category: 'signature',
    image:
      'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&q=80',
  },
  {
    name: 'Truffle Infused Risotto',
    description: 'Carnaroli rice, aged parmesan, forest herbs.',
    price: 1299,
    category: 'chef-special',
    image:
      'https://images.unsplash.com/photo-1476124369491-e7aaf03508e4?w=800&q=80',
  },
  {
    name: 'Charred Pineapple & Saffron',
    description: 'A dessert finale with gold leaf and vanilla cremeux.',
    price: 649,
    category: 'dessert',
    image:
      'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&q=80',
  },
];

const plans = [
  {
    name: 'Sunrise Breakfast Experience',
    description: 'Continental and regional breakfast with seasonal fruits.',
    price: 799,
    highlights: ['Fresh juice', 'Live station', 'Valley view seating'],
    image:
      'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800&q=80',
  },
  {
    name: 'Moonlit Chef Table',
    description: 'Five-course tasting with paired non-alcoholic beverages.',
    price: 4999,
    highlights: ['Private dining', 'Chef interaction', 'Seasonal menu'],
    image:
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
  },
];

async function seed() {
  await initDb();

  await execute('DELETE FROM dishes');
  await execute('DELETE FROM dining_plans');

  for (const dish of dishes) {
    await execute(
      `INSERT INTO dishes (name, description, price, category, image)
       VALUES (?, ?, ?, ?, ?)`,
      [dish.name, dish.description, dish.price, dish.category, dish.image]
    );
  }

  for (const plan of plans) {
    await execute(
      `INSERT INTO dining_plans (name, description, price, highlights_json, image)
       VALUES (?, ?, ?, ?, ?)`,
      [
        plan.name,
        plan.description,
        plan.price,
        JSON.stringify(plan.highlights),
        plan.image,
      ]
    );
  }

  console.log('Seed complete (MySQL).');
}

seed().catch((error) => {
  console.error('Seed failed:', error.message);
  process.exit(1);
});
