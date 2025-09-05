import React, { useState } from 'react';
import { SearchIcon, ShoppingBagIcon } from '../icons/Icons';

const dummyProducts = [
  { id: 1, name: 'Intro to Algorithms, CLRS', price: '৳1800', category: 'Books', imageUrl: 'https://picsum.photos/seed/book_clrs/300/400' },
  { id: 2, name: 'Casio FX-991EX Calculator', price: '৳1550', category: 'Electronics', imageUrl: 'https://picsum.photos/seed/calc_991/300/400' },
  { id: 3, name: 'Set of 12 Gel Pens', price: '৳250', category: 'Stationery', imageUrl: 'https://picsum.photos/seed/gel_pens/300/400' },
  { id: 4, name: 'The C Programming Language, K&R', price: '৳950', category: 'Books', imageUrl: 'https://picsum.photos/seed/book_c/300/400' },
  { id: 5, name: 'University Lab Coat (Medium)', price: '৳800', category: 'Lab Supplies', imageUrl: 'https://picsum.photos/seed/lab_coat/300/400' },
  { id: 6, name: 'A4 Notebooks (Pack of 5)', price: '৳450', category: 'Stationery', imageUrl: 'https://picsum.photos/seed/notebooks/300/400' },
  { id: 7, name: 'Safety Goggles', price: '৳300', category: 'Lab Supplies', imageUrl: 'https://picsum.photos/seed/goggles/300/400' },
  { id: 8, name: 'Concepts of Physics, H.C. Verma', price: '৳1200', category: 'Books', imageUrl: 'https://picsum.photos/seed/book_hcv/300/400' },
];

const categories = ['All', 'Books', 'Stationery', 'Electronics', 'Lab Supplies'];

const ProductCard: React.FC<{ item: typeof dummyProducts[0] }> = ({ item }) => {
    return (
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm overflow-hidden flex flex-col transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
            <img src={item.imageUrl} alt={item.name} className="w-full h-56 object-cover" />
            <div className="p-4 flex flex-col flex-grow">
                <h3 className="font-bold text-slate-800 dark:text-slate-100 flex-grow">{item.name}</h3>
                <div className="flex justify-between items-center mt-3">
                    <p className="text-lg font-extrabold text-blue-600 dark:text-blue-400">{item.price}</p>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300">In Stock</span>
                </div>
                 <button 
                    onClick={() => alert(`${item.name} added to cart! (This is a demo)`)} 
                    className="mt-4 w-full bg-blue-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center gap-2"
                >
                    <ShoppingBagIcon className="w-5 h-5" />
                    Add to Cart
                </button>
            </div>
        </div>
    );
};


const StudentStore: React.FC = () => {
    const [activeCategory, setActiveCategory] = useState('All');

    const filteredProducts = dummyProducts.filter(product => 
        activeCategory === 'All' || product.category === activeCategory
    );

    return (
        <div className="space-y-6">
            <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm">
                 <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Student Store</h2>
                 <p className="text-slate-600 dark:text-slate-300 mt-1">Your one-stop shop for all study-related essentials.</p>

                 <div className="mt-6 flex flex-col md:flex-row gap-4">
                    <div className="relative flex-grow">
                        <input type="text" placeholder="Search the store..." className="w-full p-3 pl-10 bg-slate-100 dark:bg-slate-700/50 rounded-lg border-transparent focus:ring-2 focus:ring-blue-500" />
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

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map(item => (
                    <ProductCard key={item.id} item={item} />
                ))}
            </div>
        </div>
    );
};

export default StudentStore;