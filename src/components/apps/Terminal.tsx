import React, { useEffect, useRef, useState } from 'react';
import { speakJoke } from '../../lib/humor';
import { useLocation } from 'wouter';

const HELP = 'about · projects · cv · skills · contact · whoami · clear · coffee · konami';

const Terminal: React.FC = () => {
  const [lines, setLines] = useState<string[]>(['Welcome to IbnuOS v1.0.0', 'Type "help" to get started.']);
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const [, navigate] = useLocation();

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const handleCommand = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;
    const c = cmd.toLowerCase().split(' ')[0];
    let res = '';

    switch (c) {
      case 'help':
        res = `Available: ${HELP}`;
        break;
      case 'about':
      case 'projects':
      case 'cv':
      case 'skills':
      case 'contact':
        navigate('/' + c);
        res = 'Opening ' + c + '...';
        break;
      case 'clear':
        setLines([]);
        return;
      case 'whoami':
        res = 'Ibnu Farrel Athaillah Firdaus — Student @ Undip';
        break;
      case 'coffee':
        res = 'Brewing coffee... [OK]';
        break;
      case 'konami':
        speakJoke('konami', { force: true });
        res = 'Cheat code activated!';
        break;
      default:
        res = 'Unknown command: ' + c + ' — try "help"';
        break;
    }
    if (c !== 'help') speakJoke('terminal', { force: true, cooldown: 2000 });
    setLines((l) => [...l, `$ ${cmd}`, res]);
  };

  return (
    <div
      ref={scrollRef}
      className="h-full overflow-y-auto bg-[#0b0b0d] p-3 font-mono text-[11px] text-[#d8d8de]"
      onClick={(e) => {
        if (e.target === e.currentTarget) (e.currentTarget.querySelector('input') as HTMLInputElement | null)?.focus();
      }}
    >
      {lines.map((l, i) => (
        <div key={i} className={l.startsWith('$ ') ? 'text-coral' : undefined}>
          {l}
        </div>
      ))}
      <div className="flex gap-1">
        <span className="text-coral">$</span>
        <input
          autoFocus
          className="flex-1 bg-transparent text-[#d8d8de] outline-none"
          value={input}
          aria-label="Terminal command"
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              if (input.trim()) setHistory((h) => [...h, input.trim()]);
              handleCommand(input);
              setHistIdx(-1);
              setInput('');
            } else if (e.key === 'ArrowUp' && history.length) {
              const idx = histIdx < 0 ? history.length - 1 : Math.max(0, histIdx - 1);
              setHistIdx(idx);
              setInput(history[idx]);
              e.preventDefault();
            } else if (e.key === 'ArrowDown' && histIdx >= 0) {
              const idx = histIdx + 1;
              if (idx >= history.length) {
                setHistIdx(-1);
                setInput('');
              } else {
                setHistIdx(idx);
                setInput(history[idx]);
              }
              e.preventDefault();
            }
          }}
        />
      </div>
    </div>
  );
};

export default Terminal;
