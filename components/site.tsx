'use client';
import { copy, type Lang } from '../domain/portal';
import { Header, Footer, useLanguage } from './portal/chrome';
import Screen from './portal/screen';
import Gallery from './portal/gallery';
import Logo from './logo';
import { useScrollReveal } from './portal/use-scroll-reveal';

const paths = [
  'M3 6h18v13H3z M3 10h18 M7 15h4',
  'M5 20v-2a5 5 0 0 1 10 0v2 M10 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M17 6a4 4 0 0 1 0 7 M18 15q3 1 3 5',
  'M4 4h16v16H4z M8 9h8 M12 12v5 M9.5 14.5h5',
  'M3 7h16l-3-3 M21 17H5l3 3',
  'M3 8l9-5 9 5v9l-9 5-9-5z M3 8l9 5 9-5 M12 13v9',
  'M3 19h18 M5 15l5-6 4 3 6-8'
];
export default function Site({lang}:{lang:Lang}) {
  useLanguage(lang);
  const main = useScrollReveal();
  const t=copy[lang], ar=lang==='ar';
  return <div dir={ar?'rtl':'ltr'} lang={lang}><Header lang={lang}/>
    <main ref={main}><section className="hero wrap">
      <div className="intro"><span className="kicker">{t.tag}</span>
        <h1>{ar?'معملك مرتّب.':'Workshop in order.'}<br/><em>{ar?'من أول غرزة.':'From the first stitch.'}</em></h1>
        <p>{t.desc}</p><div className="actions"><a className="button" href="#screens">{t.tour}</a><a className="text-link" href="#features">{t.nav[0]}</a></div>
      </div>
      <div className="studio"><Logo/>
        <svg className="seam" viewBox="0 0 600 500" preserveAspectRatio="none" aria-hidden="true">
          <defs><path id="seam-route" pathLength="100" d="M-15 350 C75 285 70 445 188 430 S340 280 229 303 S245 477 414 421 S605 281 555 253 S466 353 623 375"/></defs>
          <use href="#seam-route" className="seam-stitches"/>
          <use href="#seam-route" className="seam-glint"/>
        </svg><div className="pattern" aria-hidden="true"/><div className="back-device"><Screen index={2} lang={lang}/></div><div className="front-device"><Screen index={1} lang={lang}/></div><span className="studio-label">{ar?'واجهة التطبيق':'App preview'} <b> / </b> Ma’mali</span></div>
    </section>
    <div className="capabilities wrap">{(ar?['حسابات العمال','متابعة الإنتاج','إدارة المخزون']:['Worker accounts','Production records','Inventory management']).map((x,i)=><span key={x}><svg viewBox="0 0 24 24"><path d={paths[[1,2,4][i]]}/></svg>{x}</span>)}</div>
    <section id="features" className="section wrap"><span className="kicker">{t.nav[0]}</span><h2>{ar?'دفتر واحد لتفاصيل المعمل.':'One ledger for your workshop.'}</h2>
      <div className="cards">{t.features.map(([title,desc],i)=><article key={title}><svg viewBox="0 0 24 24"><path d={paths[i]}/></svg><h3>{title}</h3><p>{desc}</p></article>)}</div>
    </section>
    <Gallery lang={lang}/>
    <section className="section wrap"><span className="kicker">{ar?'طريقة الاستخدام':'Getting started'}</span><h2>{t.start}</h2><div className="steps">{t.steps.map((x,i)=><article key={x}><b>0{i+1}</b><h3>{x}</h3></article>)}</div></section>
    <section id="privacy" className="privacy wrap"><div><span className="kicker">{t.nav[2]}</span><h2>{t.privacy}</h2></div><a className="pill" href={(ar?'':'/en')+'/privacy-policy/'}>{t.policy}</a></section>
    <section className="section wrap faq-layout" id="faq"><h2>{t.faq}</h2><div>{t.questions.slice(0,4).map(([q,a])=><details className="faq" key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
    <section id="download" className="release wrap"><h2>{ar?'مَعمَلي على أندرويد':'Ma’mali for Android'}</h2><p>{t.store}</p></section>
    </main><Footer lang={lang}/></div>;
}
