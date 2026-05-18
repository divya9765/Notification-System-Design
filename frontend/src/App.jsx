import { useEffect, useState } from 'react';
import NotificationCenter from './components/NotificationCenter';

function App() {
  const [message, setMessage] = useState('Loading...');

  useEffect(() => {
    fetch('http://localhost:4000/api/hello')
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch(() => setMessage('Unable to reach backend'));
  }, []);

  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', padding: '0' }}>
      <NotificationCenter />
      <div style={{ padding: '2rem', maxWidth: '600px', margin: '0 auto', borderTop: '1px solid #eee' }}>
        <h1>Frontend</h1>
        <p>{message}</p>
      </div>
    </main>
  );
}

export default App;
