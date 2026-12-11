'use client';

import { useState } from 'react';
import Planner from './Planner';
import Pricing from './Pricing';
import Showcase from './Showcase';
import Closing, { SiteFooter } from './Closing';

export default function Home(){
const [selection, setSelection] = useState(null);
const [idea, setIdea] = useState('');
const [draft, setDraft] = useState('');
function startProject(event) {
  event.preventDefault();
  setIdea(draft.trim());
  if (window.location.hash !== '#builder') {
    window.history.pushState(null, '', '#builder');
  }
  document.getElementById('builder')?.scrollIntoView({ block: 'start' });
}
return <><header><nav className="wrap"><a className="brand" href="#top"><img src="/mark.png" alt=""/> DORMIENT <b>DIGITAL</b></a><div className="navlinks"><a href="#services">Services</a><a href="#process">Process</a><a href="#pricing">Pricing</a><a href="#faq">FAQ</a><a href="/catalogue.pdf">Catalogue</a></div><a className="navcta" href="#builder">Start a project ↗</a></nav></header>
<main id="top"><section className="hero"><div className="art" aria-hidden="true"><div className="orbit"/><div className="objectStack"><div className="objectDepth"/><div className="sculpture"/></div></div><div className="wrap heroInner"><p className="eyebrow"><i/> WEBSITES · COMMERCE · SOFTWARE</p><h1>If it runs on a screen,<br/><em>we build it.</em></h1><p className="intro">Tell us what you have in mind. We’ll turn it into a project brief, a tailored demo and a fixed quote.</p><form className="ideaForm" onSubmit={startProject}><input aria-label="Your project idea" value={draft} onChange={event=>setDraft(event.target.value)} placeholder="e.g. An online shop for my coffee business" maxLength={200}/><button className="action">Build my project <span aria-hidden="true">↗</span></button></form><div className="ideaExamples"><span>Try an example</span>{['Dental clinic','Coffee shop','Yoga studio'].map(example=><button key={example} type="button" onClick={()=>setDraft('A website for my ' + example.toLowerCase())}>{example}</button>)}</div></div></section>
<section id="services" className="wrap services"><p className="eyebrow">OUR SERVICES</p><h2>What do you want <em>to do?</em></h2><div className="cards">{[['Get found','Websites & branding','Give customers a clear picture of who you are and an easy way to get in touch.'],['Sell online','Online stores','Bring products, payments and order management together in one storefront.'],['Work smarter','Apps & software','Connect the tools your team uses for bookings, customer records and everyday work.']].map(([h,t,p],i)=><article key={h}><div className={'glyph g'+i} aria-hidden="true">{['◐','▦','⌁'][i]}</div><small>{t}</small><h3>{h}</h3><p>{p}</p></article>)}</div><a className="textlink" href="#pricing">View service packages ↗</a></section><section className="process" id="process"><div className="wrap processGrid"><div><p className="eyebrow">OUR PROCESS</p><h2>From first idea<br/>to <em>first launch.</em></h2></div><ol>{[['Tell us what you need','Choose your services and share what you want customers or your team to be able to do.'],['Explore a tailored demo','Review a practical preview built around the brief and refine the direction together.'],['Agree on the build','Confirm the scope and delivery plan before design and development begin.']].map(([title,detail])=><li key={title}><h3>{title}</h3><p>{detail}</p></li>)}</ol></div></section><Showcase/><Pricing onSelect={setSelection}/><Planner selection={selection} idea={idea} onClearPlan={()=>setSelection(null)}/><Closing/></main><SiteFooter/></>}
