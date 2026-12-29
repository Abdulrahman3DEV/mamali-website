'use client';
import { useRef, useState } from 'react';
import type { Lang } from '../../domain/portal';
import { screens } from '../../domain/screens';
import Screen from './screen';

export default function Gallery({lang}:{lang:Lang}) {
  const [index,setIndex]=useState(0);
  const dialog=useRef<HTMLDialogElement>(null);
  const touch=useRef(0);
  const ar=lang==='ar';
  const stepNumber = new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en');
  const move = (offset:number) => setIndex(current => Math.max(0, Math.min(screens.length - 1, current + offset)));
  return <section id="screens" className="section wrap exhibit">
    <div><span className="kicker">{ar?'داخل التطبيق':'Inside the app'}</span>
      <h2>{ar?'جولة في مَعمَلي':'Explore Ma’mali'}</h2>
      <div className="screen-list">{screens.map((screen,i)=><button key={screen.id} aria-pressed={index===i} onClick={()=>setIndex(i)}>
        {screen[lang]} <span aria-hidden="true">{index===i?'●':'○'}</span>
      </button>)}</div>
      <div className="tour-controls">
        <button disabled={index===0} onClick={()=>move(-1)}>{ar?'السابق':'Previous'}</button>
        <span aria-live="polite" aria-atomic="true">{ar?'الخطوة':'Step'} {stepNumber.format(index+1)} {ar?'من':'of'} {stepNumber.format(screens.length)}</span>
        <button disabled={index===screens.length-1} onClick={()=>move(1)}>{ar?'التالي':'Next'}</button>
      </div>
    </div>
    <div className="preview" onTouchStart={e=>touch.current=e.touches[0].clientX} onTouchEnd={e=>{const d=e.changedTouches[0].clientX-touch.current;if(Math.abs(d)>50)move((d<0?1:-1)*(ar?-1:1))}}>
      <button className="enlarge" onClick={()=>dialog.current?.showModal()} aria-label={(ar?'تكبير ':'Enlarge ')+screens[index][lang]}><Screen key={index} index={index} lang={lang}/></button>
    </div>
    <dialog ref={dialog}><button className="pill" onClick={()=>dialog.current?.close()}>{ar?'إغلاق':'Close'} ×</button><Screen index={index} lang={lang}/></dialog>
  </section>;
}
