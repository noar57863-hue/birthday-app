export default function BirthDate({ birthDate }) {
  const currentYear = new Date().getFullYear();
  const age = currentYear - birthDate.getFullYear();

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
        מזל טוב! אתה בן {age}. תאריך הלידה שלך הוא: {birthDate.toLocaleDateString('he-IL')}
      </p>
    </div>
  );
}