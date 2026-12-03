import { useEffect, useState } from 'react';
import { useI18nContext } from '../context/I18nContext';
import { translateText } from '../utils/translateText';

export default function GreetingCard({ greeting }) {
  const { language } = useI18nContext();
  const [translatedGreeting, setTranslatedGreeting] = useState(greeting);

  useEffect(() => {
    translateText(greeting, language).then((result) => {
      setTranslatedGreeting(result);
    });
  }, [greeting, language]);

  const cardStyle = {
    backgroundColor: '#fff8f6',
    border: '1px solid #fce1dc',
    borderRadius: '14px',
    padding: '16px 20px',
    marginBottom: '12px',
    color: '#3d4852',
    fontSize: '16px',
    lineHeight: '1.6',
    boxShadow: '0 3px 10px rgba(217, 123, 108, 0.08)',
  };

  return <div style={cardStyle}>{translatedGreeting}</div>;
}