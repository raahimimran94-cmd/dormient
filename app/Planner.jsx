'use client';

import { useEffect, useRef, useState } from 'react';
import Preview from './Preview';

const services = [
  ['Website', 'A site for your business', '◈'],
  ['Online store', 'Sell products online', '◇'],
  ['Mobile app', 'Build for phones and tablets', '▯'],
  ['Custom software', 'Connect tools and workflows', '▦'],
  ['Branding', 'Create a visual identity', '✧'],
  ['Hosting & care', 'Keep your site running', '◎']
];
const fields = [
  ['Starting point', ['New project', 'Replace a site', 'Improve a site']],
  ['Project size', ['Lean', 'Standard', 'Large']],
  ['Words and photos', ['I have them', 'I need help']],
  ['Target launch', ['Flexible', 'Within 3 months', 'Within 6 months']]
];
const steps = ['Services', 'Scope', 'Details', 'Review'];
const titles = ['What do you need help with?', 'What are you building?', 'How can we reach you?', 'Review your project brief'];

export default function Planner({ selection, idea, onClearPlan }) {
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState([]);
  const [answers, setAnswers] = useState(fields.map(([, options]) => options[0]));
  const [details, setDetails] = useState({ business: '', name: '', email: '', notes: '' });
  const heading = useRef(null);
  const previousStep = useRef(step);
  const plan = selection?.plan;

  useEffect(() => {
    if (!selection) return;
    setPicked(previous => [...new Set([...previous, selection.service])]);
    setStep(0);
  }, [selection]);

  useEffect(() => {
    if (previousStep.current !== step) heading.current?.focus();
    previousStep.current = step;
  }, [step]);

  const brief = [
    'Dormient Digital project enquiry', '',
    details.name + ' — ' + details.email,
    'Business: ' + (details.business || 'Unspecified'),
    'Services: ' + picked.join(', '),
    ...(plan ? ['Plan: ' + plan] : []),
    ...fields.map(([label], index) => label + ': ' + answers[index]),
    ...(idea ? ['Project idea: ' + idea] : []),
    'Project notes: ' + (details.notes || 'None')
  ].join('\n');

  function advance(event) {
    event.preventDefault();
    if (step < 3 && picked.length) setStep(step + 1);
  }

  function toggle(service) {
    if (picked.includes(service)) {
      setPicked(picked.filter(item => item !== service));
      if (service === selection?.service) onClearPlan();
    } else {
      setPicked([...picked, service]);
    }
  }

  return (
    <section id="builder">
      <div className="wrap">
        <p className="eyebrow">PROJECT PLANNER</p>
        <h2>Shape your <em>next project.</em></h2>
        <div className="plannerFrame">
          <form className="plannerForm" onSubmit={advance}>
            <ol className="stepTrack" aria-label="Planner progress">
              {steps.map((label, index) => <li key={label} aria-current={index === step ? 'step' : undefined} data-complete={index < step}><span>{index < step ? '✓' : index + 1}</span>{label}</li>)}
            </ol>
            <div className="stepBody" data-step={step} key={step}>
              <h3 ref={heading} tabIndex={-1}>{titles[step]}</h3>
              {step === 0 && <>
                <p>Choose one or more services to start your brief.</p>
                {idea && <p className="planTag">Project idea: {idea}</p>}
                {plan && <p className="planTag">Selected plan: {plan}</p>}
                <fieldset className="serviceChoices" aria-label="Services">
                  {services.map(([name, description, icon]) => <button type="button" key={name} aria-pressed={picked.includes(name)} onClick={() => toggle(name)}>
                    <span className="choiceIcon" aria-hidden="true">{icon}</span><span className="choiceCheck" aria-hidden="true">{picked.includes(name) ? '✓' : '+'}</span>
                    <strong>{name}</strong><small>{description}</small>
                  </button>)}
                </fieldset>
              </>}
              {step === 1 && <>
                <p className="stepIntro">Set your starting point, scope and launch timing.</p>
                <div className="scopeGroups">
                  {fields.map(([label, options], index) => (
                    <fieldset className="scopeGroup" key={label}>
                      <legend>{label}</legend>
                      <div className="pills">
                        {options.map(option => {
                          const selected = answers[index] === option;
                          return <button key={option} type="button" aria-pressed={selected} onClick={() => setAnswers(answers.map((answer, position) => position === index ? option : answer))}>
                            <span className="scopeIndicator" aria-hidden="true">{selected ? '✓' : ''}</span>{option}
                          </button>;
                        })}
                      </div>
                    </fieldset>
                  ))}
                </div>
              </>}
              {step === 2 && <><p className="stepIntro">Add your contact details to prepare your enquiry.</p><div className="plannerDetails">
                {[
                  ['business', 'Business name', 'organization', 'e.g. Studio North'],
                  ['name', 'Full name', 'name', 'e.g. Alex Morgan'],
                  ['email', 'Email address', 'email', 'e.g. alex@example.com']
                ].map(([key, label, autoComplete, placeholder]) => <label key={key}><span>{label}{key === 'business' && <span className="optional">Optional</span>}</span><input name={key} placeholder={placeholder} autoComplete={autoComplete} value={details[key]} type={key === 'email' ? 'email' : 'text'} required={key !== 'business'} maxLength={key === 'email' ? 254 : 80} onChange={event => setDetails({ ...details, [key]: event.target.value })} /></label>)}
                <label><span>Project notes<span className="optional">Optional</span></span><textarea placeholder="Tell us about your goals or any must-have features" rows="3" maxLength={1200} value={details.notes} onChange={event => setDetails({ ...details, notes: event.target.value })} /></label>
              </div></>}
              {step === 3 && <pre className="briefReview">{brief}</pre>}
            </div>
            <div className="plannerActions">
              {step > 0 && <button type="button" className="backButton" onClick={() => setStep(step - 1)}>← Back</button>}
              {step < 3 ? <button className="action" type="submit" disabled={!picked.length}>{step === 2 ? 'Review brief' : 'Continue'} <span aria-hidden="true">→</span></button> : <a className="action" href={'mailto:info@dormientdigital.com?subject=Dormient%20project%20brief&body=' + encodeURIComponent(brief)}>Open email draft <span aria-hidden="true">↗</span></a>}
            </div>
          </form>
          <aside className="plannerPreview" aria-label="Project preview and brief">
            <div className="previewHeader">
              <p className="eyebrow"><i /> PROJECT PREVIEW</p>
              <span className="sampleLabel">Sample data</span>
            </div>
            <div className="previewWindow"><Preview service={picked.at(-1) || 'Website'} business={details.business} size={answers[1]} /></div>
            <div className="briefPanel">
              <h3>Your brief</h3>
              <div className="briefServices" aria-live="polite">
                {picked.length ? <ul>{picked.map(service => <li key={service}>{service}</li>)}</ul> : <p>Choose a service to start your brief.</p>}
              </div>
              <dl><div><dt>Project size</dt><dd>{answers[1]}</dd></div><div><dt>Target launch</dt><dd>{answers[3]}</dd></div></dl>
            </div>
            <a className="expertBadge" href="mailto:info@dormientdigital.com?subject=Talk%20to%20a%20Dormient%20expert">
              <span><small>Need help with your brief?</small><strong>Talk to an expert</strong></span>
              <span className="expertArrow" aria-hidden="true">↗</span>
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
