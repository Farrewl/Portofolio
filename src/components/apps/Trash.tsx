import React, { useEffect, useRef, useState } from 'react';
import { speakJoke } from '../../lib/humor';
import { Trash2, FileText } from 'lucide-react';

const FILES = [
  'bug_final_final_v2.js',
  'last_week_assignment.docx',
  'screenshot_error_2024.png',
  'sleep_early_plan.txt',
  'coffee_no_7.jpg',
];

const Trash: React.FC = () => {
  const [files, setFiles] = useState(FILES);
  const [toast, setToast] = useState('');
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (toastTimer.current) clearTimeout(toastTimer.current); }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(''), 2500);
  };

  const remove = (file: string) => {
    setFiles((f) => f.filter((x) => x !== file));
    speakJoke('trashAction', { cooldown: 2000 });
    showToast(`"${file}" deleted.`);
  };

  const empty = () => {
    if (files.length === 0) return;
    setFiles([]);
    speakJoke('trashAction', { force: true });
    showToast('Trash emptied. Relieved?');
  };

  return (
    <div className="h-full flex flex-col text-white/90 font-sans relative">
      <div className="p-3 bg-black/20 border-b border-white/10 flex items-center justify-between font-display text-[10px]">
        <span className="text-accent">TRASH — {files.length} ITEM</span>
        <button onClick={empty} className="px-2 py-1 bg-white/10 hover:bg-white/20 rounded flex items-center gap-1">
          <Trash2 size={12} /> EMPTY
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {files.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-white/30 gap-2">
            <Trash2 size={40} />
            <p className="font-display text-xs">Empty. Like promises.</p>
          </div>
        ) : (
          files.map((file) => (
            <div key={file} className="flex items-center justify-between p-2.5 bg-white/5 border border-white/10 rounded group">
              <div className="flex items-center gap-2">
                <FileText size={14} className="text-white/40" />
                <span className="text-xs">{file}</span>
              </div>
              <div className="flex gap-1">
                <button
                  onClick={() => remove(file)}
                  className="p-1 hover:bg-accent/30 rounded opacity-60 group-hover:opacity-100"
                  aria-label={`Delete ${file}`}
                >
                  <Trash2 size={12} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {toast && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-black/80 border border-accent/40 rounded font-display text-[10px] text-accent">
          {toast}
        </div>
      )}
    </div>
  );
};

export default Trash;
