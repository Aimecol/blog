export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  parent?: string;
  subcategories?: Category[];
}

export const categories: Category[] = [
  // General / Lifestyle
  {
    id: 'lifestyle',
    name: 'Lifestyle',
    slug: 'lifestyle',
    description: 'Personal development, wellness, and life improvement',
    subcategories: [
      {
        id: 'personal-development',
        name: 'Personal Development',
        slug: 'personal-development',
        description: 'Self-improvement and growth strategies',
        parent: 'lifestyle'
      },
      {
        id: 'productivity',
        name: 'Productivity & Time Management',
        slug: 'productivity',
        description: 'Efficiency tips and time management strategies',
        parent: 'lifestyle'
      },
      {
        id: 'wellness',
        name: 'Self-Care & Wellness',
        slug: 'wellness',
        description: 'Mental and physical wellness practices',
        parent: 'lifestyle'
      },
      {
        id: 'minimalism',
        name: 'Minimalism',
        slug: 'minimalism',
        description: 'Simple living and decluttering',
        parent: 'lifestyle'
      },
      {
        id: 'hobbies',
        name: 'Hobbies & Leisure',
        slug: 'hobbies',
        description: 'Fun activities and recreational pursuits',
        parent: 'lifestyle'
      },
      {
        id: 'relationships',
        name: 'Relationships & Dating',
        slug: 'relationships',
        description: 'Love, dating, and relationship advice',
        parent: 'lifestyle'
      },
      {
        id: 'parenting',
        name: 'Parenting & Family',
        slug: 'parenting',
        description: 'Family life and parenting guidance',
        parent: 'lifestyle'
      }
    ]
  },

  // Technology & Digital
  {
    id: 'technology',
    name: 'Technology & Digital',
    slug: 'technology',
    description: 'Latest in tech, programming, and digital innovation',
    subcategories: [
      {
        id: 'tech-news',
        name: 'Technology News',
        slug: 'tech-news',
        description: 'Latest technology news and updates',
        parent: 'technology'
      },
      {
        id: 'programming',
        name: 'Programming & Coding',
        slug: 'programming',
        description: 'Coding tutorials and programming guides',
        parent: 'technology'
      },
      {
        id: 'web-development',
        name: 'Web Development',
        slug: 'web-development',
        description: 'Frontend and backend web development',
        parent: 'technology'
      },
      {
        id: 'mobile-apps',
        name: 'Mobile Apps',
        slug: 'mobile-apps',
        description: 'Mobile app development and reviews',
        parent: 'technology'
      },
      {
        id: 'ai-ml',
        name: 'AI & Machine Learning',
        slug: 'ai-ml',
        description: 'Artificial intelligence and machine learning',
        parent: 'technology'
      },
      {
        id: 'cybersecurity',
        name: 'Cybersecurity',
        slug: 'cybersecurity',
        description: 'Security, privacy, and data protection',
        parent: 'technology'
      },
      {
        id: 'gadgets',
        name: 'Gadgets & Reviews',
        slug: 'gadgets',
        description: 'Tech gadgets and product reviews',
        parent: 'technology'
      },
      {
        id: 'cloud-devops',
        name: 'Cloud & DevOps',
        slug: 'cloud-devops',
        description: 'Cloud computing and DevOps practices',
        parent: 'technology'
      },
      {
        id: 'blockchain',
        name: 'Blockchain & Crypto',
        slug: 'blockchain',
        description: 'Blockchain technology and cryptocurrency',
        parent: 'technology'
      },
      {
        id: 'gaming',
        name: 'Gaming',
        slug: 'gaming',
        description: 'Video games and gaming culture',
        parent: 'technology'
      }
    ]
  },

  // Business & Finance
  {
    id: 'business',
    name: 'Business & Finance',
    slug: 'business',
    description: 'Business insights, entrepreneurship, and financial advice',
    subcategories: [
      {
        id: 'business-news',
        name: 'Business News',
        slug: 'business-news',
        description: 'Latest business news and market updates',
        parent: 'business'
      },
      {
        id: 'entrepreneurship',
        name: 'Entrepreneurship & Startups',
        slug: 'entrepreneurship',
        description: 'Startup advice and entrepreneurial insights',
        parent: 'business'
      },
      {
        id: 'marketing',
        name: 'Marketing & Advertising',
        slug: 'marketing',
        description: 'Marketing strategies and advertising tips',
        parent: 'business'
      },
      {
        id: 'sales',
        name: 'Sales & Growth Hacking',
        slug: 'sales',
        description: 'Sales techniques and growth strategies',
        parent: 'business'
      },
      {
        id: 'management',
        name: 'Management & Leadership',
        slug: 'management',
        description: 'Leadership skills and management practices',
        parent: 'business'
      },
      {
        id: 'hr',
        name: 'Human Resources & Hiring',
        slug: 'hr',
        description: 'HR practices and recruitment strategies',
        parent: 'business'
      },
      {
        id: 'ecommerce',
        name: 'E-Commerce & Dropshipping',
        slug: 'ecommerce',
        description: 'Online business and e-commerce strategies',
        parent: 'business'
      },
      {
        id: 'freelancing',
        name: 'Freelancing & Remote Work',
        slug: 'freelancing',
        description: 'Freelance tips and remote work strategies',
        parent: 'business'
      },
      {
        id: 'finance',
        name: 'Finance & Investing',
        slug: 'finance',
        description: 'Investment strategies and financial planning',
        parent: 'business'
      },
      {
        id: 'stock-market',
        name: 'Stock Market & Trading',
        slug: 'stock-market',
        description: 'Stock trading and market analysis',
        parent: 'business'
      },
      {
        id: 'real-estate',
        name: 'Real Estate',
        slug: 'real-estate',
        description: 'Real estate investment and property management',
        parent: 'business'
      },
      {
        id: 'economics',
        name: 'Economics',
        slug: 'economics',
        description: 'Economic trends and analysis',
        parent: 'business'
      },
      {
        id: 'personal-finance',
        name: 'Personal Finance & Budgeting',
        slug: 'personal-finance',
        description: 'Personal budgeting and financial planning',
        parent: 'business'
      }
    ]
  },

  // Travel & Places
  {
    id: 'travel',
    name: 'Travel & Places',
    slug: 'travel',
    description: 'Travel guides, adventures, and destination insights',
    subcategories: [
      {
        id: 'travel-guides',
        name: 'Travel Guides',
        slug: 'travel-guides',
        description: 'Destination guides and travel tips',
        parent: 'travel'
      },
      {
        id: 'adventure-travel',
        name: 'Adventure Travel',
        slug: 'adventure-travel',
        description: 'Extreme sports and adventure activities',
        parent: 'travel'
      },
      {
        id: 'budget-travel',
        name: 'Budget Travel',
        slug: 'budget-travel',
        description: 'Affordable travel tips and budget destinations',
        parent: 'travel'
      },
      {
        id: 'luxury-travel',
        name: 'Luxury Travel',
        slug: 'luxury-travel',
        description: 'Premium travel experiences and luxury destinations',
        parent: 'travel'
      },
      {
        id: 'digital-nomad',
        name: 'Digital Nomad Lifestyle',
        slug: 'digital-nomad',
        description: 'Remote work while traveling',
        parent: 'travel'
      }
    ]
  },

  // Food & Drink
  {
    id: 'food',
    name: 'Food & Drink',
    slug: 'food',
    description: 'Culinary adventures, recipes, and food culture',
    subcategories: [
      {
        id: 'recipes',
        name: 'Recipes',
        slug: 'recipes',
        description: 'Delicious recipes and cooking instructions',
        parent: 'food'
      },
      {
        id: 'healthy-eating',
        name: 'Healthy Eating',
        slug: 'healthy-eating',
        description: 'Nutritious meals and healthy lifestyle',
        parent: 'food'
      },
      {
        id: 'vegan-vegetarian',
        name: 'Vegan & Vegetarian',
        slug: 'vegan-vegetarian',
        description: 'Plant-based recipes and lifestyle',
        parent: 'food'
      },
      {
        id: 'baking',
        name: 'Baking & Desserts',
        slug: 'baking',
        description: 'Sweet treats and baking techniques',
        parent: 'food'
      },
      {
        id: 'coffee-culture',
        name: 'Coffee Culture',
        slug: 'coffee-culture',
        description: 'Coffee brewing, reviews, and culture',
        parent: 'food'
      }
    ]
  },

  // Health & Fitness
  {
    id: 'health',
    name: 'Health & Fitness',
    slug: 'health',
    description: 'Physical and mental wellness, fitness, and healthcare',
    subcategories: [
      {
        id: 'nutrition',
        name: 'Nutrition & Diet',
        slug: 'nutrition',
        description: 'Nutritional guidance and diet plans',
        parent: 'health'
      },
      {
        id: 'exercise',
        name: 'Exercise & Workouts',
        slug: 'exercise',
        description: 'Fitness routines and workout plans',
        parent: 'health'
      },
      {
        id: 'yoga-meditation',
        name: 'Yoga & Meditation',
        slug: 'yoga-meditation',
        description: 'Mindfulness practices and spiritual wellness',
        parent: 'health'
      },
      {
        id: 'mental-health',
        name: 'Mental Health',
        slug: 'mental-health',
        description: 'Mental wellness and psychological health',
        parent: 'health'
      }
    ]
  }
];
