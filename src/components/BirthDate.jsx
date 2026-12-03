import { useEffect, useState } from 'react';
import { useI18nContext } from '../context/I18nContext';
import { translateText } from '../utils/translateText';

export default function BirthDate({ birthDate }) {
  const { language } = useI18nContext();

  const currentYear = new Date().getFullYear();
  const age = currentYear - birthDate.getFullYear();

  const locales = {
    he: 'he-IL',
    en: 'en-US',
    fr: 'fr-FR',
  };

  const formattedDate = birthDate.toLocaleDateString(locales[language] || 'he-IL');
  const hebrewMessage = `מזל טוב! אתה בן ${age}. תאריך הלידה שלך הוא: ${formattedDate}`;

  const [translatedMessage, setTranslatedMessage] = useState(hebrewMessage);

  useEffect(() => {
    translateText(hebrewMessage, language).then((result) => {
      setTranslatedMessage(result);
    });
  }, [language, hebrewMessage]);

  const cardStyle = {
    backgroundColor: '#f2fbfb',
    border: '1px solid #cce7e8',
    borderRadius: '16px',
    padding: '20px',
    marginBottom: '24px',
    textAlign: 'center',
    boxShadow: '0 4px 12px rgba(42, 157, 143, 0.08)',
  };

  return (
    <div style={cardStyle}>
      <p style={{ fontSize: '18px', fontWeight: '600', color: '#2a9d8f', margin: 0 }}>
        {translatedMessage}
      </p>
    </div>
  );
}