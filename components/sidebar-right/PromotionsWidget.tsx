import React from 'react';

const sponsoredItems = [
  {
    id: 1,
    name: 'Dorm Mini-Fridge (Almost New)',
    price: '৳4,500',
    seller: 'Rahim S.',
    imageUrl: 'https://picsum.photos/seed/fridge/300/200',
  },
  {
    id: 2,
    name: 'Noise Cancelling Headphones',
    price: '৳3,000',
    seller: 'John D.',
    imageUrl: 'https://picsum.photos/seed/headphones/300/200',
  },
  {
    id: 3,
    name: 'Introduction to Algorithms (CLRS)',
    price: '৳1,500',
    seller: 'Rahim S.',
    imageUrl: 'https://picsum.photos/seed/book2/300/200',
  },
];

const PromotionsWidget: React.FC = () => {
  return (
    <aside className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm space-y-4 transition-colors duration-300">
      <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100 border-b border-slate-200 dark:border-slate-700 pb-3">Sponsored Promotions</h3>
      <ul className="space-y-4">
        {sponsoredItems.map((item) => (
          <li key={item.id} className="flex items-center space-x-4 group cursor-pointer">
            <img src={item.imageUrl} alt={item.name} className="w-16 h-16 rounded-lg object-cover flex-shrink-0" />
            <div className="overflow-hidden">
              <p className="font-semibold text-slate-700 dark:text-slate-200 group-hover:text-blue-500 truncate">{item.name}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">by {item.seller}</p>
              <p className="text-sm font-bold text-blue-600 dark:text-blue-400">{item.price}</p>
            </div>
          </li>
        ))}
      </ul>
      <button 
        onClick={() => alert('Promotion feature coming soon!')}
        className="w-full bg-blue-500 text-white font-bold py-2.5 px-4 rounded-lg hover:bg-blue-600 transition-colors"
      >
        Promote your item
      </button>
    </aside>
  );
};

export default PromotionsWidget;