import { useEffect } from 'react';

function App() {
  useEffect(() => {
    window.location.replace('/attendix/website.html');
  }, []);

  return <h2>Opening Attendix...</h2>;
}

export default App;
