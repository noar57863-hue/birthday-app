import { useI18nContext } from './context/I18nContext';
import ChooseLanguage from './components/ChooseLanguage';
import BirthDate from './components/BirthDate';
import GreetingsList from './components/GreetingsList';

export default function App() {
  const { language } = useI18nContext();
  const birthDate = new Date(2015, 10, 20);

  const greetings = [
    'יום הולדת שמח! המון בריאות, שמחה והצלחה בכל מעשה ידיך.',
    'מאחלים לך שנה מלאה באור, חיוכים והגשמת כל החלומות!',
    'עד 120 שנה של אושר, נחת ושמחת חיים!',
  ];

  const pageStyle = {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #f2fbfb 0%, #fff6f4 100%)',
    padding: '36px 20px',
    direction: language === 'he' ? 'rtl' : 'ltr',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  };

  const containerStyle = {
    maxWidth: '600px',
    margin: '0 auto',
    backgroundColor: '#ffffff',
    borderRadius: '20px',
    padding: '28px',
    boxShadow: '0 10px 28px rgba(45, 55, 72, 0.08)',
  };

  return (
    <div style={pageStyle}>
      <div style={containerStyle}>
        <h1 style={{ textAlign: 'center', color: '#2a9d8f', marginTop: 0 }}>
          {language === 'he' ? 'חוגגים יום הולדת' : language === 'en' ? 'Birthday Celebration' : 'Fête d\'anniversaire'}
        </h1>

        <ChooseLanguage />
        <BirthDate birthDate={birthDate} />
        <GreetingsList greetings={greetings} />
      </div>
    </div>
  );
}