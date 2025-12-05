import React from 'react';
import { ShieldCheck, Menu } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-lg bg-white/80 border-b border-gray-100 shadow-sm transition-all duration-300">
      <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2 text-teal-700">
          <ShieldCheck className="h-8 w-8" />
          <span className="text-2xl font-bold tracking-tight">ICP</span>
        </div>

        <nav className="hidden md:flex gap-8 items-center font-medium text-gray-600">
          <a href="#" className="hover:text-teal-600 transition-colors">الرئيسية</a>
          <a href="#latest-news" className="hover:text-teal-600 transition-colors">آخر الأخبار</a>
          <a href="#briefing" className="hover:text-teal-600 transition-colors">الموجز الذكي</a>
          <a href="#resources" className="hover:text-teal-600 transition-colors">المصادر</a>
        </nav>

        <div className="flex items-center gap-4">
          <button className="hidden md:block px-5 py-2 rounded-full bg-teal-600 text-white font-semibold hover:bg-teal-700 transition-all shadow-md hover:shadow-lg text-sm">
            تسجيل دخول الأعضاء
          </button>
          <button className="md:hidden p-2 text-gray-600">
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>
    </header>
  );
};