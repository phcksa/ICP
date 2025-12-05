import React, { useEffect, useState } from 'react';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { NewsArticle } from '../types';
import { getArticles } from '../services/articleService';

export const NewsGrid: React.FC = () => {
  const [articles, setArticles] = useState<NewsArticle[]>([]);

  useEffect(() => {
    // Load articles from service
    const loadArticles = () => {
      const data = getArticles();
      setArticles(data);
    };

    loadArticles();
    
    // Optional: Listen for storage events if multiple tabs update data
    window.addEventListener('storage', loadArticles);
    return () => window.removeEventListener('storage', loadArticles);
  }, []);

  return (
    <section id="latest-news" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">أحدث المقالات</h2>
            <p className="text-gray-600">مختارات من أهم المصادر الطبية الموثوقة</p>
          </div>
          <a href="#" className="hidden md:flex items-center gap-2 text-teal-600 font-semibold hover:text-teal-700 transition-colors">
            عرض الكل <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        {articles.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            لا توجد مقالات منشورة حالياً.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => (
              <article key={article.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group border border-gray-100 flex flex-col">
                <div className="relative overflow-hidden h-48 flex-shrink-0">
                  <img 
                    src={article.imageUrl || 'https://images.unsplash.com/photo-1584036561566-b45238f2e132?auto=format&fit=crop&q=80&w=2070'} 
                    alt={article.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=2070';
                    }}
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-teal-700 shadow-sm">
                    {article.category}
                  </div>
                </div>
                
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {article.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {article.readTime}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-teal-600 transition-colors line-clamp-2">
                    {article.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed flex-grow">
                    {article.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between border-t border-gray-100 pt-4 mt-auto">
                    <span className="text-xs font-semibold text-gray-700">بواسطة {article.author}</span>
                    <button className="text-teal-600 text-sm font-semibold hover:underline">اقرأ المزيد</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
        
        <div className="mt-10 text-center md:hidden">
          <button className="px-6 py-3 border-2 border-teal-600 text-teal-600 rounded-xl font-bold w-full hover:bg-teal-50 transition-colors">
            عرض كل المقالات
          </button>
        </div>
      </div>
    </section>
  );
};