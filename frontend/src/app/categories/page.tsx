import React from 'react';
import { categories } from '@/data/categories';
import CategoryCard from '@/components/categories/CategoryCard';
import { Search, Filter } from 'lucide-react';

export const metadata = {
  title: 'Categories - BlogSystem',
  description: 'Explore all blog categories and discover content that interests you.',
};

const CategoriesPage = () => {
  // Mock post counts for demonstration
  const getPostCount = (categoryId: string) => {
    const counts: { [key: string]: number } = {
      'lifestyle': 45,
      'technology': 78,
      'business': 62,
      'travel': 34,
      'food': 29,
      'health': 41,
    };
    return counts[categoryId] || Math.floor(Math.random() * 50) + 5;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 text-white">
        <div className="px-4 md:px-12 py-16">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl md:text-5xl font-bold mb-4">
              Explore Categories
            </h1>
            <p className="text-lg md:text-xl text-blue-100 mb-8">
              Discover content tailored to your interests across our diverse range of topics
            </p>
            
            {/* Search Bar */}
            <div className="max-w-md mx-auto relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search categories..."
                className="w-full pl-10 pr-4 py-3 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="px-4 md:px-12 py-12">
        <div className="max-w-7xl mx-auto">
          {/* Filter Bar */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">All Categories</h2>
              <p className="text-gray-600">
                {categories.length} main categories with {categories.reduce((acc, cat) => acc + (cat.subcategories?.length || 0), 0)} subcategories
              </p>
            </div>
            
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <Filter className="w-4 h-4" />
              <span className="text-sm">Filter</span>
            </button>
          </div>

          {/* Main Categories Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {categories.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                variant="featured"
                postCount={getPostCount(category.id)}
                showSubcategories={false}
              />
            ))}
          </div>

          {/* Detailed Categories with Subcategories */}
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Categories & Subcategories</h2>
              <p className="text-gray-600">
                Explore detailed subcategories for more specific content
              </p>
            </div>

            {categories.map((category) => (
              <div key={category.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className={`p-6 ${category.bgColor} border-b border-gray-200`}>
                  <div className="flex items-center gap-4">
                    <div className={`
                      w-16 h-16 rounded-2xl flex items-center justify-center text-2xl
                      bg-gradient-to-br ${category.color} text-white shadow-lg
                    `}>
                      {category.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className={`text-xl font-bold ${category.textColor} mb-1`}>
                        {category.name}
                      </h3>
                      <p className="text-gray-600 mb-2">
                        {category.description}
                      </p>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span>{getPostCount(category.id)} posts</span>
                        {category.subcategories && (
                          <span>{category.subcategories.length} subcategories</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Subcategories */}
                {category.subcategories && category.subcategories.length > 0 && (
                  <div className="p-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {category.subcategories.map((subcategory) => (
                        <CategoryCard
                          key={subcategory.id}
                          category={subcategory}
                          variant="compact"
                          postCount={Math.floor(Math.random() * 20) + 3}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="mt-16 text-center bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
            <h2 className="text-2xl font-bold mb-4">
              Can't Find What You're Looking For?
            </h2>
            <p className="text-blue-100 mb-6">
              Suggest a new category or topic you'd like to see covered
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors">
                Suggest a Category
              </button>
              <button className="border border-white text-white px-6 py-3 rounded-lg font-medium hover:bg-white hover:text-blue-600 transition-colors">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoriesPage;
