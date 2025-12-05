import React, { useState, useEffect } from 'react';
import { Plus, Trash2, ArrowRight, LayoutDashboard, Image as ImageIcon, Save } from 'lucide-react';
import { NewsArticle } from '../types';
import { addArticle, deleteArticle, getArticles } from '../services/articleService';

interface AdminDashboardProps {
  onBack: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onBack }) => {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    category: '',
    author: '',
    readTime: '',
    imageUrl: ''
  });

  useEffect(() => {
    setArticles(getArticles());
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newArticle = addArticle({
      ...formData,
      // Default image if empty
      imageUrl: formData.imageUrl || 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=2070'
    });
    setArticles([newArticle, ...articles]);
    // Reset form
    setFormData({
      title: '',
      excerpt: '',
      category: '',
      author: '',
      readTime: '',
      imageUrl: ''
    });
    alert('تم إضافة المقال بنجاح');
  };

  const handleDelete = (id: string) => {
    if (confirm('هل أنت متأكد من حذف هذا المقال؟')) {
      deleteArticle(id);
      setArticles(articles.filter(a => a.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 pb-20">
      {/* Admin Header */}
      <header className="bg-slate-900 text-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <LayoutDashboard className="h-6 w-6 text-teal-400" />
            <h1 className="text-xl font-bold">لوحة تحكم المشرفين</h1>
          </div>
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
          >
            الرجوع للموقع <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Add Article Form */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-md p-6 sticky top-24">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2 border-b pb-4">
              <Plus className="h-5 w-5 text-teal-600" />
              إضافة مقال جديد
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">عنوان المقال</label>
                <input
                  required
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                  placeholder="مثال: تحديثات بروتوكول التعقيم"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">التصنيف</label>
                <select 
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal-500 outline-none bg-white"
                >
                  <option value="">اختر التصنيف...</option>
                  <option value="بروتوكولات">بروتوكولات</option>
                  <option value="أبحاث">أبحاث</option>
                  <option value="توعية">توعية</option>
                  <option value="أخبار عالمية">أخبار عالمية</option>
                  <option value="تنبيهات">تنبيهات وبائية</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">الكاتب</label>
                <input
                  required
                  type="text"
                  name="author"
                  value={formData.author}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                  placeholder="مثال: د. محمد العتيبي"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">وقت القراءة</label>
                <input
                  required
                  type="text"
                  name="readTime"
                  value={formData.readTime}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                  placeholder="مثال: 5 دقائق"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">رابط الصورة (اختياري)</label>
                <div className="relative">
                  <ImageIcon className="absolute right-3 top-3 h-4 w-4 text-gray-400" />
                  <input
                    type="url"
                    name="imageUrl"
                    value={formData.imageUrl}
                    onChange={handleChange}
                    className="w-full px-4 py-2 pr-10 border rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                    placeholder="https://example.com/image.jpg"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">مقتطف قصير</label>
                <textarea
                  required
                  name="excerpt"
                  value={formData.excerpt}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                  placeholder="اكتب ملخصاً قصيراً للمقال يظهر في الصفحة الرئيسية..."
                />
              </div>

              <button 
                type="submit" 
                className="w-full bg-teal-600 text-white py-3 rounded-lg font-bold hover:bg-teal-700 transition-colors flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
              >
                <Save className="h-5 w-5" />
                نشر المقال
              </button>
            </form>
          </div>
        </div>

        {/* Article List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-slate-800">المقالات المنشورة ({articles.length})</h2>
          </div>

          {articles.length === 0 ? (
             <div className="bg-white p-12 text-center rounded-xl border-2 border-dashed border-gray-300">
               <p className="text-gray-500">لا توجد مقالات حالياً. ابدأ بإضافة مقال جديد.</p>
             </div>
          ) : (
            <div className="space-y-4">
              {articles.map((article) => (
                <div key={article.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex gap-4 items-start hover:shadow-md transition-shadow">
                  <div className="h-24 w-24 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100">
                    <img 
                      src={article.imageUrl || 'https://via.placeholder.com/150'} 
                      alt={article.title} 
                      className="h-full w-full object-cover"
                      onError={(e) => (e.target as HTMLImageElement).src = 'https://via.placeholder.com/150'}
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h3 className="font-bold text-gray-900 mb-1">{article.title}</h3>
                      <button 
                        onClick={() => handleDelete(article.id)}
                        className="text-red-500 hover:text-red-700 p-1 hover:bg-red-50 rounded transition-colors"
                        title="حذف المقال"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                    <div className="text-sm text-teal-600 font-medium mb-1">{article.category}</div>
                    <p className="text-sm text-gray-500 line-clamp-2">{article.excerpt}</p>
                    <div className="mt-2 text-xs text-gray-400">
                      {article.date} • {article.author}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};