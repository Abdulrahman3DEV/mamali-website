'use client';
import { useEffect, useState } from 'react';
import { themeKey, themeQuery, type Mode } from '../../infrastructure/theme';
import type { Lang } from '../../domain/portal';

export default function Appearance({lang}:{lang:Lang}) {
  const [mode, setMode] = useState<Mode>('system');
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const media = window.matchMedia(themeQuery);
    function sync() {
      let value: Mode = 'system';
      try {
        const saved = localStorage.getItem(themeKey);
        if (saved === 'light' || saved === 'dark') value = saved;
      } catch {}
      setMode(value);
      document.documentElement.dataset.theme = value === 'system' ? (media.matches ? 'dark' : 'light') : value;
    }
    sync();
    media.addEventListener('change', sync);
    window.addEventListener('storage', sync);
    return () => {media.removeEventListener('change', sync); window.removeEventListener('storage', sync)};
  }, []);
  const names = lang === 'ar' ? ['الجهاز','فاتح','داكن'] : ['System','Light','Dark'];
  return <div className="appearance" onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setOpen(false)}} onKeyDown={e=>{if(e.key==='Escape'){e.currentTarget.querySelector('button')?.focus();setOpen(false)}}}>
    <button className="theme-toggle" aria-label={lang==='ar'?'اختيار المظهر':'Choose appearance'} aria-expanded={open} onClick={()=>setOpen(!open)}>
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor"/></svg>
    </button>
    {open && <div className="choices">{(['system','light','dark'] as const).map((v,i)=><button key={v} aria-pressed={mode===v} onClick={()=>{setMode(v);try{localStorage.setItem(themeKey,v)}catch{}document.documentElement.dataset.theme=v==='system'?(matchMedia(themeQuery).matches?'dark':'light'):v;setOpen(false)}}>{names[i]}</button>)}</div>}
  </div>;
}
