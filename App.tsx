import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { NewsGrid } from './components/NewsGrid';
import { SmartBriefing } from './components/SmartBriefing';
import { Footer } from './components/Footer';
import { AdminDashboard } from './components/AdminDashboard';
import { Lock } from 'lucide-react';

function App() {
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [view, setView] = useState<'home' | 'admin'>('home');

  // Check localStorage on load (optional persistence)
  useEffect(() => {
    const storedSub = localStorage.getItem('icp_subscribed');
    if (storedSub === 'true') {
      setIsSubscribed(true);
    }
  }, []);

  const handleSubscribe = () => {
    setIsSubscribed(true);
    localStorage.setItem('icp_subscribed', 'true');
    // Scroll smoothly to content
    setTimeout(() => {
      document.getElementById('briefing')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  // If Admin View is active, render Dashboard
  if (view === 'admin') {
    return <AdminDashboard onBack={() => setView('home')} />;
  }

  // Main App View
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-teal-100 selection:text-teal-900">
      <Header />
      <main>
        <Hero onSubscribe={handleSubscribe} isSubscribed={isSubscribed} />
        
        {/* Content Protector Wrapper */}
        <div className="relative">
          <div className={`transition-all duration-700 ${!isSubscribed ? 'blur-xl grayscale opacity-50 pointer-events-none select-none h-[800px] overflow-hidden' : ''}`}>
            <SmartBriefing />
            <NewsGrid />
          </div>

          {!isSubscribed && (
            <div className="absolute inset-0 z-10 flex flex-col items-center pt-32 bg-gradient-to-b from-transparent to-slate-50/90">
              <div className="bg-white/90 backdrop-blur-md p-8 rounded-3xl shadow-2xl border border-teal-100 text-center max-w-lg mx-4 transform hover:scale-105 transition-transform duration-300">
                <div className="bg-teal-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Lock className="h-8 w-8 text-teal-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  هذا المحتوى حصري للمشتركين
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  لقراءة الموجز الذكي وأحدث أخبار مكافحة العدوى، يرجى الاشتراك في نشرة ICP الإخبارية في الأعلى.
                </p>
                <button 
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="bg-teal-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-teal-700 transition-all shadow-lg hover:shadow-teal-500/30 w-full"
                >
                  الذهاب للاشتراك
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer onAdminClick={() => setView('admin')} />
    </div>
  );
}

export default App;