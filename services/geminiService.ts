import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateWeeklyBriefing = async (): Promise<string> => {
  try {
    const prompt = `
      تصرف كخبير استشاري في مكافحة العدوى والصحة العامة.
      قم بكتابة "موجز أسبوعي" قصير (حوالي 150 كلمة) يلخص أهم الاتجاهات العالمية الحالية في مجال مكافحة العدوى، وبروتوكولات التعقيم، والأوبئة الفيروسية.
      
      يجب أن يكون الأسلوب احترافيًا، علميًا، وموجهًا للأطباء والممارسين الصحيين.
      استخدم التنسيق التالي:
      - عنوان جذاب.
      - 3 نقاط رئيسية ملخصة.
      - نصيحة عملية واحدة لهذا الأسبوع.
      
      اكتب المحتوى باللغة العربية فقط.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("لم يتم استلام أي نص من النموذج.");
    }
    return text;

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("حدث خطأ أثناء توليد الموجز الذكي. يرجى المحاولة لاحقاً.");
  }
};
