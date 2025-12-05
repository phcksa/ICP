import React from 'react';
import { ShieldCheck, Twitter, Linkedin, Facebook, Settings } from 'lucide-react';

interface FooterProps {
  onAdminClick?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onAdminClick }) => {
  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-1 space-y-4">
            <div className="flex items-center gap-2 text-teal-400">
              <ShieldCheck className="h-8 w-8" />
              <span className="text-2xl font-bold tracking-tight">ICP</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              منصة ICP هي المصدر الأول لأخبار مكافحة العدوى (Infection Control Prevention) وبروتوكولات السلامة الصحية.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-teal-600 transition-colors text-slate-300 hover:text-white">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-teal-600 transition-colors text-slate-300 hover:text-white">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-teal-600 transition-colors text-slate-300 hover:text-white">
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-6 text-white">روابط سريعة</h4>
            <ul className="space-y-3 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-teal-400 transition-colors">عن ICP</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">الفريق الطبي</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">سياسة الخصوصية</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">شروط الاستخدام</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 text-white">المصادر</h4>
            <ul className="space-y-3 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-teal-400 transition-colors">منظمة الصحة العالمية</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">CDC</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">وزارة الصحة</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">الأبحاث المنشورة</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 text-white">اتصل بنا</h4>
            <ul className="space-y-3 text-slate-400 text-sm">
              <li>info@icp-news.com</li>
              <li>الرياض، المملكة العربية السعودية</li>
              <li>+966 55 555 5555</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-xs">© 2024 ICP Newsletter. جميع الحقوق محفوظة.</p>
          <div className="flex items-center gap-4">
            <p className="text-slate-600 text-xs">صمم وطور بواسطة الذكاء الاصطناعي</p>
            {onAdminClick && (
              <button 
                onClick={onAdminClick}
                className="flex items-center gap-1 text-slate-700 hover:text-teal-500 transition-colors text-xs"
                title="لوحة تحكم المشرفين"
              >
                <Settings className="h-3 w-3" />
                <span>إدارة</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};