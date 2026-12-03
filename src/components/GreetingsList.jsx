import GreetingCard from './GreetingCard';

export default function GreetingsList({ greetings }) {
  return (
    <div>
      <h3 style={{ color: '#d97b6c', marginBottom: '14px' }}>ברכות ליום ההולדת</h3>
      {greetings.map((item, index) => (
        <GreetingCard key={index} greeting={item} />
      ))}
    </div>
  );
}