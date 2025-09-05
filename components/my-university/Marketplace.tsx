import React, { useState } from 'react';
import { SearchIcon, ArrowLeftIcon } from '../icons/Icons';

const sellers: { [id: string]: { name: string; avatar: string; bg: string; } } = {
  'salmanh': { name: 'Salman H.', avatar: 'S', bg: 'bg-pink-500' },
  'omarf': { name: 'Omar F.', avatar: 'O', bg: 'bg-yellow-500' },
  'rahims': { name: 'Rahim S.', avatar: 'R', bg: 'bg-indigo-500' },
  'ahmeda': { name: 'Ahmed A.', avatar: 'A', bg: 'bg-blue-500' },
  'johnd': { name: 'John D.', avatar: 'J', bg: 'bg-green-500' },
  'karima': { name: 'Karim A.', avatar: 'K', bg: 'bg-teal-500' },
};

const dummyProducts = [
  {
    id: 1,
    name: 'Used Graphics Calculator FX-991EX',
    price: '৳1,200',
    sellerId: 'salmanh',
    category: 'Electronics',
    imageUrl: 'https://picsum.photos/seed/calc/300/200',
  },
  {
    id: 2,
    name: 'C++ Programming Textbook (7th Ed.)',
    price: '৳800',
    sellerId: 'omarf',
    category: 'Books',
    imageUrl: 'https://picsum.photos/seed/book1/300/200',
  },
  {
    id: 3,
    name: 'Dorm Mini-Fridge (Almost New)',
    price: '৳4,500',
    sellerId: 'rahims',
    category: 'Furniture',
    imageUrl: 'https://picsum.photos/seed/fridge/300/200',
  },
  {
    id: 4,
    name: 'Portable Study Table',
    price: '৳1,500',
    sellerId: 'ahmeda',
    category: 'Furniture',
    imageUrl: 'https://picsum.photos/seed/table/300/200',
  },
  {
    id: 5,
    name: 'Noise Cancelling Headphones',
    price: '৳3,000',
    sellerId: 'johnd',
    category: 'Electronics',
    imageUrl: 'https://picsum.photos/seed/headphones/300/200',
  },
  {
    id: 6,
    name: 'Complete Set of Lab Coats & Goggles',
    price: '৳700',
    sellerId: 'karima',
    category: 'Other',
    imageUrl: 'https://picsum.photos/seed/lab/300/200',
  },
  {
    id: 7,
    name: 'Introduction to Algorithms (CLRS)',
    price: '৳1,500',
    sellerId: 'rahims',
    category: 'Books',
    imageUrl: 'https://picsum.photos/seed/book2/300/200',
  },
  {
    id: 8,
    name: 'Ergonomic Study Chair',
    price: '৳3,500',
    sellerId: 'salmanh',
    category: 'Furniture',
    imageUrl: 'https://picsum.photos/seed/chair/300/200',
  },
];

const categories = ['All', 'Books', 'Electronics', 'Furniture', 'Other'];

const ProductCard: React.FC<{ item: typeof dummyProducts[0]; onSellerClick?: (sellerId: string) => void; }> = ({ item, onSellerClick }) => {
    const seller = sellers[item.sellerId];
    return (
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 flex flex-col">
            <img src={item.imageUrl} alt={item.name} className="w-full h-40 object-cover" />
            <div className="p-4 flex flex-col flex-grow">
                <h3 className="font-bold text-slate-800 dark:text-slate-100 truncate flex-grow">{item.name}</h3>
                <p 
                    onClick={onSellerClick ? () => onSellerClick(item.sellerId) : undefined}
                    className={`text-sm text-slate-500 dark:text-slate-400 mt-1 ${onSellerClick ? 'cursor-pointer hover:underline' : ''}`}
                >
                    Sold by {seller.name}
                </p>
                <div className="flex justify-between items-center mt-3">
                    <p className="text-lg font-extrabold text-blue-600 dark:text-blue-400">{item.price}</p>
                    <button onClick={() => alert(`Viewing details for ${item.name}`)} className="text-sm font-semibold text-blue-600 dark:text-blue-300 hover:underline">
                        View Details
                    </button>
                </div>
            </div>
        </div>
    );
};

const SellItemModal: React.FC<{ onClose: () => void }> = ({ onClose }) => (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6 max-w-md w-full">
            <h2 className="text-xl font-bold mb-4">Sell an Item</h2>
            <p className="text-slate-600 dark:text-slate-300">This is a placeholder form for selling an item.</p>
            <div className="mt-6 flex justify-end gap-3">
                <button onClick={onClose} className="bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-slate-200 font-bold py-2 px-4 rounded-lg">Cancel</button>
                <button onClick={onClose} className="bg-blue-500 text-white font-bold py-2 px-4 rounded-lg">Post Item</button>
            </div>
        </div>
    </div>
);

const Marketplace: React.FC = () => {
    const [activeCategory, setActiveCategory] = useState('All');
    const [isSellModalOpen, setIsSellModalOpen] = useState(false);
    const [viewingSellerId, setViewingSellerId] = useState<string | null>(null);

    if (viewingSellerId) {
        const seller = sellers[viewingSellerId];
        const sellerProducts = dummyProducts.filter(p => p.sellerId === viewingSellerId);
        return (
            <div className="space-y-6">
                 <button 
                    onClick={() => setViewingSellerId(null)} 
                    className="flex items-center gap-2 text-base font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
                >
                    <ArrowLeftIcon className="w-6 h-6" />
                    <span>Back to Marketplace</span>
                </button>
                <div className="bg-white dark:bg-slate-800 p-3 rounded-2xl shadow-sm flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full ${seller.bg} flex-shrink-0 flex items-center justify-center text-white font-bold text-xl`}>
                        {seller.avatar}
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">{seller.name}</h2>
                        <p className="text-sm text-slate-500 dark:text-slate-400">@{viewingSellerId}</p>
                    </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {sellerProducts.map(item => <ProductCard key={item.id} item={item} />)}
                </div>
            </div>
        )
    }

    return (
        <div className="space-y-8">
            {isSellModalOpen && <SellItemModal onClose={() => setIsSellModalOpen(false)} />}
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm transition-colors duration-300">
                <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Campus Marketplace</h2>
                        <p className="text-slate-600 dark:text-slate-300 mt-1">Buy and sell items within the university community.</p>
                    </div>
                    <button 
                        onClick={() => setIsSellModalOpen(true)}
                        className="bg-blue-500 text-white font-bold py-2.5 px-6 rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center gap-2 shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" />
                        </svg>
                        <span>Sell an Item</span>
                    </button>
                </div>
                <div className="mt-6 flex flex-col md:flex-row gap-4">
                    <div className="relative flex-grow">
                        <input type="text" placeholder="Search for items..." className="w-full p-3 pl-10 bg-slate-100 dark:bg-slate-700/50 rounded-lg border border-slate-200 dark:border-slate-600 focus:ring-0 focus:border-blue-500" />
                        <SearchIcon className="absolute w-5 h-5 left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    </div>
                    <div className="bg-slate-100 dark:bg-slate-700/50 p-1 rounded-lg flex items-center space-x-1 flex-wrap justify-center">
                        {categories.map(category => (
                            <button 
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={`px-4 py-1.5 text-sm font-semibold rounded-md transition-colors ${
                                    activeCategory === category 
                                    ? 'bg-white dark:bg-slate-800 shadow-sm text-slate-800 dark:text-slate-100' 
                                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                                }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {dummyProducts.map(item => <ProductCard key={item.id} item={item} onSellerClick={setViewingSellerId} />)}
            </div>
        </div>
    );
};

export default Marketplace;
