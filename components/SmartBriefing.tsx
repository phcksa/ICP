import React, { useState } from 'react';
import { Sparkles, Loader2, Bot, RefreshCcw } from 'lucide-react';
import { generateWeeklyBriefing } from '../services/geminiService';
import { BriefingState } from '../types';
import ReactMarkdown from 'react-markdown';

export const SmartBriefing: React.FC = () => {
  const [briefing, setBriefing] = useState<BriefingState>({
    content: '',
    isLoading: false,
    error: null,
  });

  const handleGenerate = async () => {
    setBriefing({ ...briefing, isLoading: true, error: null });
    try {
      const content = await generateWeeklyBriefing();
      setBriefing({ content, isLoading: false, error: null });
    } catch (error: any) {
      setBriefing({ 
        content: '', 
        isLoading: false, 
        error: error.message || 'حدث خطأ غير متوقع' 
      });
    }
  };

  return (
    <section id="briefing" className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-3xl p-8 md:p-12 text-white shadow-2xl relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

          <div className="relative z-10 flex flex-col md:flex-row gap-8 md:gap-12 items-start">
            <div className="md:w-1/3 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/30 text-sm font-medium">
                <Sparkles className="h-4 w-4" />
                <span>مدعوم بالذكاء الاصطناعي</span>
              </div>
              <h2 className="text-3xl font-bold leading-tight">
                الموجز الأسبوعي الذكي
              </h2>
              <p className="text-slate-300 leading-relaxed">
                استخدم نموذج Gemini لتحليل وتلخيص أهم ما ورد في تقارير منظمة الصحة العالمية ومراكز السيطرة على الأمراض لهذا الأسبوع في ثوانٍ.
              </p>
              
              <button
                onClick={handleGenerate}
                disabled={briefing.isLoading}
                className="group flex items-center gap-3 bg-white text-slate-900 px-6 py-3 rounded-xl font-bold hover:bg-teal-50 transition-all disabled:opacity-70 disabled:cursor-not-allowed w-full md:w-auto justify-center"
              >
                {briefing.isLoading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin text-teal-600" />
                    <span>جاري التحليل...</span>
                  </>
                ) : (
                  <>
                    <Bot className="h-5 w-5 text-teal-600 group-hover:scale-110 transition-transform" />
                    <span>{briefing.content ? 'تحديث الموجز' : 'توليد الموجز الآن'}</span>
                  </>
                )}
              </button>
            </div>

            <div className="md:w-2/3 w-full bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 min-h-[300px] flex flex-col relative">
              {briefing.error && (
                <div className="flex flex-col items-center justify-center h-full text-red-300 gap-2">
                   <p>{briefing.error}</p>
                   <button onClick={handleGenerate} className="text-sm underline hover:text-white">حاول مرة أخرى</button>
                </div>
              )}

              {!briefing.content && !briefing.isLoading && !briefing.error && (
                <div className="flex flex-col items-center justify-center h-full text-slate-400 gap-4">
                  <Bot className="h-16 w-16 opacity-50" />
                  <p className="text-center">اضغط على زر "توليد الموجز" للحصول على ملخص فوري لآخر الأخبار</p>
                </div>
              )}

              {briefing.isLoading && (
                 <div className="flex flex-col items-center justify-center h-full gap-4">
                    <Loader2 className="h-10 w-10 text-teal-400 animate-spin" />
                    <p className="text-teal-200 animate-pulse">يقوم الذكاء الاصطناعي بجمع وتحليل البيانات...</p>
                 </div>
              )}

              {briefing.content && !briefing.isLoading && (
                <div className="prose prose-invert prose-p:text-slate-300 prose-headings:text-white prose-li:text-slate-300 max-w-none">
                  <ReactMarkdown>{briefing.content}</ReactMarkdown>
                  <div className="mt-6 pt-4 border-t border-white/10 flex justify-end">
                    <span className="text-xs text-slate-500">تم التوليد بواسطة Gemini AI • يرجى مراجعة المصادر الأصلية</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
