export const meds = Array.from({ length: 6 }).map((_, i) => ({ id: i + 1, name: `NeoCure ${i + 1}`, category: ['Tablets','Syrups','Vitamins'][i%3], price: 19 + i * 7, rating: 4.6 }));
export const categories = ['Tablets', 'Syrups', 'Vitamins', 'Baby Care', 'Skin Care', 'Diabetes Care', 'Healthcare'];
