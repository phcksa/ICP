import React, { useState } from 'react';
import { Mail, CheckCircle, AlertCircle, Loader2, Lock } from 'lucide-react';
import { SubscriptionStatus } from '../types';

interface HeroProps {
  onSubscribe: () => void;
  isSubscribed: boolean;
}

export const Hero: React.FC<HeroProps> = ({ onSubscribe, isSubscribed }) => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<SubscriptionStatus>(SubscriptionStatus.IDLE);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus(SubscriptionStatus.LOADING);
    
    // Simulate API call
    setTimeout(() => {
      setStatus(SubscriptionStatus.SUCCESS);
      setEmail('');
      onSubscribe(); // Unlock the content
    }, 1500);
  };

  return (
    <section className="relative overflow-hidden py-16 md:py-24 bg-gradient-to-br from-teal-50 to-blue-50">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-12">
          
          <div className="flex-1 text-center md:text-right space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-sm font-medium border border-teal-200">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
              </span>
              تحديثات يومية لأخصائيي مكافحة العدوى
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
              نشرة <span className="text-teal-600">ICP</span> المتخصصة <br/>
              في مكافحة العدوى
            </h1>
            
            <p className="text-lg text-gray-600 max-w-2xl mx-auto md:mx-0 leading-relaxed">
              المحتوى حصري للمشتركين. اشترك الآن في نشرة ICP للحصول على آخر التحديثات، بروتوكولات التعقيم، وتحذيرات الأوبئة العالمية.
            </p>

            {!isSubscribed ? (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto md:mx-0">
                <div className="relative flex-grow">
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-400">
                    <Mail className="h-5 w-5" />
                  </div>
                  <input
                    type="email"
                    className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all shadow-sm"
                    placeholder="أدخل بريدك الإلكتروني لفتح المحتوى"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={status === SubscriptionStatus.LOADING || status === SubscriptionStatus.SUCCESS}
                    required
                  />
                </div>
                <button 
                  type="submit" 
                  disabled={status === SubscriptionStatus.LOADING || status === SubscriptionStatus.SUCCESS}
                  className="px-6 py-3 rounded-xl bg-teal-600 text-white font-bold hover:bg-teal-700 transition-all shadow-lg hover:shadow-teal-500/25 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center min-w-[140px]"
                >
                  {status === SubscriptionStatus.LOADING ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : status === SubscriptionStatus.SUCCESS ? (
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5" />
                      <span>تم الاشتراك</span>
                    </div>
                  ) : (
                    'اشترك للدخول'
                  )}
                </button>
              </form>
            ) : (
              <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3 text-green-800 max-w-md mx-auto md:mx-0 animate-fade-in">
                <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0" />
                <div>
                  <p className="font-bold">أهلاً بك، عضو ICP</p>
                  <p className="text-sm">يمكنك الآن تصفح الأخبار والموجز الذكي أدناه.</p>
                </div>
              </div>
            )}
            
            {status === SubscriptionStatus.SUCCESS && !isSubscribed && (
               <p className="text-green-600 text-sm mt-2 font-medium">جاري فتح المحتوى...</p>
            )}

            <div className="pt-6 flex items-center justify-center md:justify-start gap-6 text-gray-500 text-sm">
              <div className="flex items-center gap-2">
                <Lock className="h-4 w-4 text-teal-500" />
                <span>محتوى حصري</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-teal-500" />
                <span>مجانية بالكامل</span>
              </div>
            </div>
          </div>

          <div className="flex-1 relative hidden md:block">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-teal-400/20 rounded-full blur-3xl -z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=2070" 
              alt="Lab research" 
              className="rounded-2xl shadow-2xl border-4 border-white rotate-2 hover:rotate-0 transition-transform duration-500"
            />
             <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-xl border border-gray-100 flex items-center gap-3 animate-bounce-slow">
                <div className="bg-red-100 p-2 rounded-full text-red-600">
                  <AlertCircle className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">تنبيه عاجل</p>
                  <p className="text-sm font-bold text-gray-800">تحديث بروتوكول ISO-14001</p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};