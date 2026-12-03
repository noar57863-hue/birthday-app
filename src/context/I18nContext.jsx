import { createContext, useContext, useState } from 'react';

// 1. הגדרת הקונטקסט עם ערכים דיפולטיביים להשלמה אוטומטית
const I18nContext = createContext({
  language: 'he',
  changeLanguage: () => {},
});

// 2. קומפוננטת Provider שמקבלת children
export function I18nProvider({ children }) {
  const [language, setLanguage] = useState('he');

  const changeLanguage = (newLang) => {
    setLanguage(newLang);
  };

  return (
    <I18nContext.Provider value={{ language, changeLanguage }}>
      {children}
    </I18nContext.Provider>
  );
}

// 3. Custom Hook שמספק את הקונטקסט לכל הקומפוננטות
export function useI18nContext() {
  return useContext(I18nContext);
}