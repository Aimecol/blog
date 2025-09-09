import React from 'react';
import Link from 'next/link';
import { Category } from '@/data/categories';
import { ChevronRight } from 'lucide-react';

interface CategoryCardProps {
  category: Category;
  variant?: 'default' | 'compact' | 'featured';
  showSubcategories?: boolean;
  postCount?: number;
}

const CategoryCard: React.FC<CategoryCardProps> = ({
  category,
  variant = 'default',
  showSubcategories = false,
  postCount = 0
}) => {
  if (variant === 'compact') {
    return (
      <Link href={`/categories/${category.slug}`}>
        <div className={`
          group cursor-pointer rounded-sm border transition-all duration-200 p-3
          ${category.bgColor} ${category.borderColor} ${category.hoverColor}
          hover:shadow-md hover:scale-105
        `}>
          <div className="flex items-center gap-3">
            <div className={`
              w-10 h-10 rounded-sm flex items-center justify-center text-lg
              bg-gradient-to-br ${category.color} text-white shadow-sm
            `}>
              {category.icon}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className={`font-medium text-sm ${category.textColor} group-hover:text-opacity-80 transition-colors`}>
                {category.name}
              </h3>
              {postCount > 0 && (
                <p className="text-xs text-gray-500 mt-1">
                  {postCount} posts
                </p>
              )}
            </div>
            <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-gray-600 transition-colors" />
          </div>
        </div>
      </Link>
    );
  }

  if (variant === 'featured') {
    return (
      <Link href={`/categories/${category.slug}`}>
        <div className={`
          group cursor-pointer rounded-xl border transition-all duration-300 p-6
          ${category.bgColor} ${category.borderColor} ${category.hoverColor}
          hover:shadow-lg hover:scale-105 hover:-translate-y-1
        `}>
          <div className="text-center">
            <div className={`
              w-16 h-16 mx-auto rounded-2xl flex items-center justify-center text-2xl mb-4
              bg-gradient-to-br ${category.color} text-white shadow-lg
              group-hover:shadow-xl transition-shadow duration-300
            `}>
              {category.icon}
            </div>
            <h3 className={`font-semibold text-lg ${category.textColor} mb-2 group-hover:text-opacity-80 transition-colors`}>
              {category.name}
            </h3>
            <p className="text-sm text-gray-600 mb-3 line-clamp-2">
              {category.description}
            </p>
            {postCount > 0 && (
              <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
                <span>{postCount} posts</span>
                {category.subcategories && category.subcategories.length > 0 && (
                  <>
                    <span>•</span>
                    <span>{category.subcategories.length} subcategories</span>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </Link>
    );
  }

  // Default variant
  return (
    <div className={`
      rounded-sm border transition-all duration-200 p-4
      ${category.bgColor} ${category.borderColor}
    `}>
      <Link href={`/categories/${category.slug}`}>
        <div className={`group cursor-pointer ${category.hoverColor} rounded-sm p-2 -m-2 transition-colors duration-200`}>
          <div className="flex items-start gap-4">
            <div className={`
              w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0
              bg-gradient-to-br ${category.color} text-white shadow-sm
              group-hover:shadow-md transition-shadow duration-200
            `}>
              {category.icon}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className={`font-semibold text-base ${category.textColor} mb-1 group-hover:text-opacity-80 transition-colors`}>
                {category.name}
              </h3>
              <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                {category.description}
              </p>
              {postCount > 0 && (
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <span>{postCount} posts</span>
                  {category.subcategories && category.subcategories.length > 0 && (
                    <>
                      <span>•</span>
                      <span>{category.subcategories.length} subcategories</span>
                    </>
                  )}
                </div>
              )}
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-gray-600 transition-colors flex-shrink-0" />
          </div>
        </div>
      </Link>

      {/* Subcategories */}
      {showSubcategories && category.subcategories && category.subcategories.length > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {category.subcategories.slice(0, 6).map((subcategory) => (
              <Link
                key={subcategory.id}
                href={`/categories/${subcategory.slug}`}
                className={`
                  group flex items-center gap-2 p-2 rounded-sm transition-colors duration-200
                  ${subcategory.hoverColor} hover:shadow-sm
                `}
              >
                <span className="text-sm">{subcategory.icon}</span>
                <span className={`text-sm ${subcategory.textColor} group-hover:text-opacity-80 transition-colors`}>
                  {subcategory.name}
                </span>
              </Link>
            ))}
            {category.subcategories.length > 6 && (
              <Link
                href={`/categories/${category.slug}`}
                className="flex items-center gap-2 p-2 rounded-sm text-sm text-gray-500 hover:text-gray-700 transition-colors"
              >
                <span>+{category.subcategories.length - 6} more</span>
                <ChevronRight className="w-3 h-3" />
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoryCard;
