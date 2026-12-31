
import { useEffect, useState } from 'react';
import LandingApp from './LandingApp';
import TeamOpsApp from './pages/TeamOpsApp';

function App() {
  const [route, setRoute] = useState(
    window.location.hash.slice(1)
  );

  useEffect(() => {
    function updateRoute() {
      setRoute(window.location.hash.slice(1));
    }

    window.addEventListener('hashchange', updateRoute);

    return () => {
      window.removeEventListener('hashchange', updateRoute);
    };
  }, []);

  const appRoutes = [
    'login',
    'signup',
    'signup-preview',
    'app',
  ];

  if (appRoutes.includes(route)) {
    return (
      <TeamOpsApp
        initialMode={
          route === 'signup' || route === 'signup-preview'
            ? 'signup'
            : 'login'
        }
      />
    );
  }

  return <LandingApp />;
}

export default App;
