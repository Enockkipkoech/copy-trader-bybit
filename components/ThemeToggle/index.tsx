// components/ThemeToggle/index.tsx
import { useState, useEffect } from 'react';
import { BsSun, BsMoonStars } from 'react-icons/bs';
import { ToggleButton } from './styles';

const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const darkModePreference = window.matchMedia('(prefers-color-scheme: dark)');
      setIsDark(darkModePreference.matches);

      const handler = (e: MediaQueryListEvent) => setIsDark(e.matches);
      darkModePreference.addEventListener('change', handler);
      return () => darkModePreference.removeEventListener('change', handler);
    }
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    if (typeof window !== 'undefined') {
      document.documentElement.style.setProperty(
        'color-scheme',
        !isDark ? 'dark' : 'light'
      );
    }
  };

  return (
    <ToggleButton onClick={toggleTheme} aria-label="Toggle theme">
      {isDark ? <BsSun size={20} /> : <BsMoonStars size={20} />}
    </ToggleButton>
  );
};

export default ThemeToggle;