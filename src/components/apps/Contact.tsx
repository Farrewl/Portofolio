import React, { useState } from 'react';
import { portfolioData } from '../../data/portfolio';
import { speakJoke } from '../../lib/humor';
import { Mail, Send, Copy, Github, Linkedin, Instagram, MessageCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', subject: '', message: '' });
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    speakJoke('submitForm', { force: true });
    const body = `Nama: ${formData.name}\n\n${formData.message}`;
    window.location.href = `mailto:${portfolioData.contact.email}?subject=${encodeURIComponent(
      formData.subject,
    )}&body=${encodeURIComponent(body)}`;
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked */
    }
  };

  const inputClass =
    'w-full rounded border border-white/10 bg-black/30 p-2 text-xs outline-none focus:border-coral';

  return (
    <div className="flex h-full flex-col space-y-4 overflow-y-auto p-4 font-sans text-white/90">
      <div className="flex gap-2">
        <a
          href={`mailto:${portfolioData.contact.email}`}
          className="flex flex-1 items-center justify-center gap-2 rounded bg-coral p-3 font-pixel text-xs transition-colors hover:bg-coral/80"
        >
          <Mail size={14} /> EMAIL
        </a>
        <button
          onClick={copyEmail}
          className="flex items-center justify-center gap-2 rounded border border-white/10 bg-white/5 p-3 font-pixel text-xs transition-colors hover:bg-white/10"
        >
          <Copy size={14} /> {copied ? 'TERSALIN' : 'SALIN'}
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3 rounded-lg border border-white/10 bg-black/20 p-4">
        <input
          type="text"
          placeholder="Nama Anda"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className={inputClass}
          required
        />
        <input
          type="text"
          placeholder="Subjek Pesan"
          value={formData.subject}
          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
          className={inputClass}
          required
        />
        <textarea
          placeholder="Tulis pesan untuk saya..."
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className={`${inputClass} h-24 resize-none`}
          required
        />
        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded border border-white/10 bg-white/5 p-2 font-pixel text-xs transition-colors hover:bg-coral hover:text-white"
        >
          <Send size={12} /> KIRIM EMAIL
        </button>
      </form>

      <div className="flex justify-center gap-5 border-t border-white/10 py-3">
        <a href={`https://wa.me/${portfolioData.contact.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="text-white/60 hover:text-coral">
          <MessageCircle size={18} />
        </a>
        <a href={portfolioData.contact.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-white/60 hover:text-coral">
          <Github size={18} />
        </a>
        <a href={portfolioData.contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-white/60 hover:text-coral">
          <Linkedin size={18} />
        </a>
        <a href={portfolioData.contact.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="text-white/60 hover:text-coral">
          <Instagram size={18} />
        </a>
      </div>
    </div>
  );
};

export default Contact;
