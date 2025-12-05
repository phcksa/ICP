import { NewsArticle } from '../types';

const STORAGE_KEY = 'icp_articles';

const INITIAL_ARTICLES: NewsArticle[] = [
  {
    id: '1',
    title: 'تحديثات جديدة في بروتوكول تعقيم غرف العمليات',
    excerpt: 'أصدرت الهيئة العالمية لمكافحة العدوى توجيهات جديدة بخصوص تهوية غرف العمليات واستخدام الأشعة فوق البنفسجية.',
    category: 'بروتوكولات',
    date: '10 أكتوبر 2023',
    imageUrl: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=2053',
    author: 'د. أحمد سالم',
    readTime: '5 دقائق'
  },
  {
    id: '2',
    title: 'مقاومة المضادات الحيوية: التحدي القادم',
    excerpt: 'دراسة حديثة تكشف عن سلالات بكتيرية جديدة في وحدات العناية المركزة تتطلب استراتيجيات عزل فورية.',
    category: 'أبحاث',
    date: '08 أكتوبر 2023',
    imageUrl: 'https://images.unsplash.com/photo-1584036561566-b45238f2e132?auto=format&fit=crop&q=80&w=2070',
    author: 'سارة العلي',
    readTime: '3 دقائق'
  },
  {
    id: '3',
    title: 'أهمية نظافة اليدين: إحصائيات 2024',
    excerpt: 'تقرير يوضح انخفاض معدلات العدوى المكتسبة في المستشفيات بنسبة 15% بفضل برامج التوعية المكثفة.',
    category: 'توعية',
    date: '05 أكتوبر 2023',
    imageUrl: 'https://images.unsplash.com/photo-1633613286991-611fe299c4be?auto=format&fit=crop&q=80&w=2070',
    author: 'هيئة التحرير',
    readTime: '4 دقائق'
  }
];

export const getArticles = (): NewsArticle[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_ARTICLES));
    return INITIAL_ARTICLES;
  }
  return JSON.parse(stored);
};

export const addArticle = (article: Omit<NewsArticle, 'id' | 'date'>): NewsArticle => {
  const articles = getArticles();
  const newArticle: NewsArticle = {
    ...article,
    id: Date.now().toString(),
    date: new Date().toLocaleDateString('ar-SA', { day: 'numeric', month: 'long', year: 'numeric' }),
  };
  
  const updatedArticles = [newArticle, ...articles];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedArticles));
  return newArticle;
};

export const deleteArticle = (id: string): void => {
  const articles = getArticles();
  const updatedArticles = articles.filter(a => a.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedArticles));
};