import { useEffect } from 'react';
import { AppProviders } from './app/providers';
import { AppRouter } from './app/router';
import { useAppStore } from './stores/appStore';

// App 只负责组合 Provider、Router，并同步少量全局副作用。
export default function App() {
  const theme = useAppStore((state) => state.theme);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  return (
    <AppProviders>
      <AppRouter />
    </AppProviders>
  );
}
