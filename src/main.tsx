import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Router } from 'wouter';
import { useHashLocation } from 'wouter/use-hash-location';
import '@fontsource-variable/space-grotesk';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/700.css';
import './index.css';
import BootScreen from './components/OS/BootScreen';
import LoginScreen from './components/OS/LoginScreen';
import RebootScreen from './components/OS/RebootScreen';
import Desktop from './components/OS/Desktop';
import SimpleView from './components/SimpleView';
import ErrorBoundary from './components/ErrorBoundary';
import { LazyMotion, domAnimation } from 'framer-motion';
import { APP_IDS } from './os/apps';
import { useOSStore } from './store/osStore';
import { useSettingsStore } from './store/settingsStore';
import { useLiteMode } from './lib/useLiteMode';

export default function App() {
  const [location] = useHashLocation();
  const [booted, setBooted] = useState(false);
  const [entered, setEntered] = useState(false);
  const [rebooting, setRebooting] = useState(() => sessionStorage.getItem('portfolio-reboot') === 'true');
  const setRebooted = () => {
    sessionStorage.setItem('portfolio-booted', 'true');
    setBooted(true);
    setEntered(false);
  };
  const theme = useSettingsStore((s) => s.theme);
  const lite = useLiteMode();

  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light');
  }, [theme]);

  useEffect(() => {
    document.documentElement.classList.toggle('lite', lite);
  }, [lite]);

  // Resolve boot/login state from sessionStorage + deep links.
  useEffect(() => {
    if (rebooting || location === '/simple') return;
    const path = location.replace(/^\/|\/$/g, '');
    const sessionBoot = sessionStorage.getItem('portfolio-booted');
    const sessionEnter = sessionStorage.getItem('portfolio-entered');

    // Deep link straight to an app: bypass boot and login.
    const deep = APP_IDS.find((id) => id === path);
    if (deep && !sessionBoot) {
      sessionStorage.setItem('portfolio-booted', 'true');
      sessionStorage.setItem('portfolio-entered', 'true');
      useOSStore.getState().openApp(deep);
      setBooted(true);
      setEntered(true);
      return;
    }

    if (sessionBoot) {
      setBooted(true);
      setEntered(!!sessionEnter);
    }
  }, [location, rebooting]);

  // Persist flags whenever state changes.
  useEffect(() => {
    if (booted) sessionStorage.setItem('portfolio-booted', 'true');
    if (entered) sessionStorage.setItem('portfolio-entered', 'true');
  }, [booted, entered]);

  if (location === '/simple') return <SimpleView />;
  if (rebooting) {
    return (
      <RebootScreen
        onDone={() => {
          sessionStorage.removeItem('portfolio-reboot');
          sessionStorage.removeItem('portfolio-entered');
          setRebooted();
          setRebooting(false);
        }}
      />
    );
  }
  if (!booted) return <BootScreen setBooted={setBooted} />;
  if (!entered) return <LoginScreen setEntered={setEntered} />;
  return <Desktop location={location} />;
}

createRoot(document.getElementById('root')!).render(
  <Router hook={useHashLocation}>
    <LazyMotion features={domAnimation} strict>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </LazyMotion>
  </Router>
);
