'use client';

import { useEffect, useRef, useState } from 'react';
import ProjectConcept from './ProjectConcept';

const services = [
  ['Website', 'Give customers a place to find and contact you.', '◈'],
  ['Online store', 'Showcase products and take orders online.', '◇'],
  ['Mobile app', 'Build something people can use on the go.', '▯'],
  ['Custom software', 'Make everyday work easier for your team.', '▦'],
  ['Branding', 'Give your business a look people recognize.', '✧'],
  ['Hosting & care', 'Keep your site running and up to date.', '◎']
];
const fields = [
  ['Starting point', ['New project', 'Replace a site', 'Improve a site']],
  ['Project size', ['Lean', 'Standard', 'Large']],
  ['Words and photos', ['I have them', 'I need help']],
  ['Target launch', ['Flexible', 'Within 3 months', 'Within 6 months']]
];
const steps = [
  ['Services', 'What do you need help with?', 'Pick whatever fits. If you need a website and branding, you can choose both.'],
  ['Scope', 'What are you building?', 'Tell us where you’re starting and when you’d like to launch. An estimate is fine.'],
  ['Details', 'How can we reach you?', 'Give us a name and email so we know who to reply to. You can add anything else we should know below.'],
  ['Review', 'Review your project brief', 'Check your brief and contact details, then open the email draft when you’re ready to send it.']
];

export default function Planner({ selection, idea, onClearPlan }) {
  const [step, setStep] = useState(0);
  const [startedScope, setStartedScope] = useState(false);
  const [direction, setDirection] = useState('forward');
  const [picked, setPicked] = useState([]);
  const [answers, setAnswers] = useState(fields.map(([, options]) => options[0]));
  const [details, setDetails] = useState({ business: '', name: '', email: '', notes: '' });
  const heading = useRef(null);
  const previousStep = useRef(step);
  const plan = selection?.plan;
  const [stepName, title, intro] = steps[step];
  const scope = fields.map(([label], index) => [label, answers[index]]);

  useEffect(() => {
    if (!selection) return;
    setPicked(previous => [...new Set([...previous, selection.service])]);
    setStep(0);
  }, [selection]);

  useEffect(() => {
    if (previousStep.current !== step && heading.current) {
      heading.current.focus({ preventScroll: true });
      const top = heading.current.getBoundingClientRect().top;
      if (top < 85 || top > window.innerHeight - 80) heading.current.scrollIntoView({ block: 'start' });
    }
    previousStep.current = step;
  }, [step]);

  const brief = [
    'Dormient Digital project enquiry', '',
    details.name + ' - ' + details.email,
    'Business: ' + (details.business || 'Unspecified'),
    'Services: ' + picked.join(', '),
    ...(plan ? ['Plan: ' + plan] : []),
    ...scope.map(([label, value]) => label + ': ' + value),
    ...(idea ? ['Project idea: ' + idea] : []),
    'Project notes: ' + (details.notes || 'None')
  ].join('\n');

  function goTo(nextStep) {
    setDirection(nextStep < step ? 'back' : 'forward');
    setStep(nextStep);
  }

  function advance(event) {
    event.preventDefault();
    if (step < 3 && picked.length) {
      setStartedScope(true);
      goTo(step + 1);
    }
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
        <div className="plannerHeading">
          <p className="eyebrow">PROJECT PLANNER</p>
          <h2>Let’s talk about <em>your project.</em></h2>
          <p>Start with what you know. We’ll turn your choices into a brief you can check before emailing us.</p>
        </div>
        <div className="plannerFrame">
          <form className="plannerForm" onSubmit={advance}>
            <div className="plannerProgress">
              <div className="progressCaption"><strong>Step {step + 1} of {steps.length}</strong><span>{stepName}</span></div>
              <div className="progressTrack" role="progressbar" aria-label="Project brief progress" aria-valuemin={0} aria-valuemax={steps.length} aria-valuenow={step + 1} aria-valuetext={'Step ' + (step + 1) + ' of ' + steps.length + ': ' + stepName}>
                <span style={{ '--brief-progress': (step + 1) / steps.length }} />
              </div>
              <ol className="stepTrack" aria-label="Planner steps">
                {steps.map(([label], index) => <li key={label} aria-current={index === step ? 'step' : undefined} data-complete={index < step}><span aria-hidden="true">{index < step ? '✓' : index + 1}</span>{label}</li>)}
              </ol>
            </div>
            <div className="stepBody" data-step={step} data-direction={direction} key={step}>
              <h3 ref={heading} tabIndex={-1}>{title}</h3>
              <p className="stepIntro">{intro}</p>
              {step === 0 && <fieldset className="serviceChoices" aria-label="Services">
                {services.map(([name, description, icon]) => <button type="button" key={name} aria-pressed={picked.includes(name)} onClick={() => toggle(name)}>
                  <span className="choiceIcon" aria-hidden="true">{icon}</span><span className="choiceCheck" aria-hidden="true">{picked.includes(name) ? '✓' : '+'}</span>
                  <strong>{name}</strong><small>{description}</small>
                </button>)}
              </fieldset>}
              {step === 1 && <div className="scopeGroups">
                {fields.map(([label, options], index) => <fieldset className="scopeGroup" key={label}>
                  <legend>{label}</legend>
                  <div className="pills">
                    {options.map(option => {
                      const selected = answers[index] === option;
                      return <button key={option} type="button" aria-pressed={selected} onClick={() => setAnswers(answers.map((answer, position) => position === index ? option : answer))}>
                        <span className="scopeIndicator" aria-hidden="true">{selected ? '✓' : ''}</span>{option}
                      </button>;
                    })}
                  </div>
                </fieldset>)}
              </div>}
              {step === 2 && <div className="plannerDetails">
                {[
                  ['business', 'Business name', 'organization', 'e.g. Studio North'],
                  ['name', 'Full name', 'name', 'e.g. Alex Morgan'],
                  ['email', 'Email address', 'email', 'e.g. alex@example.com']
                ].map(([key, label, autoComplete, placeholder]) => <label key={key}>
                  <span>{label}{key === 'business' && <span className="optional">Optional</span>}</span>
                  <input name={key} placeholder={placeholder} autoComplete={autoComplete} value={details[key]} type={key === 'email' ? 'email' : 'text'} required={key !== 'business'} maxLength={key === 'email' ? 254 : 80} onChange={event => setDetails({ ...details, [key]: event.target.value })} />
                </label>)}
                <label><span>Project notes<span className="optional">Optional</span></span><textarea placeholder="What should customers be able to do? Is there anything you already have or need help with?" rows="4" maxLength={1200} value={details.notes} onChange={event => setDetails({ ...details, notes: event.target.value })} /></label>
              </div>}
              {step === 3 && <dl className="reviewDetails">
                <div><dt>Name</dt><dd>{details.name}</dd></div>
                <div><dt>Email</dt><dd>{details.email}</dd></div>
                {details.business.trim() && <div><dt>Business</dt><dd>{details.business}</dd></div>}
                {details.notes.trim() && <div><dt>Notes</dt><dd>{details.notes}</dd></div>}
              </dl>}
            </div>
            <div className="plannerActions">
              {step > 0 && <button type="button" className="backButton" onClick={() => goTo(step - 1)}>← Back</button>}
              {step < 3 ? <button className="action" type="submit" disabled={!picked.length}>{step === 2 ? 'Review brief' : 'Continue'} <span aria-hidden="true">→</span></button> : <a className="action" href={'mailto:info@dormientdigital.com?subject=Dormient%20project%20brief&body=' + encodeURIComponent(brief)}>Open email draft <span aria-hidden="true">↗</span></a>}
            </div>
          </form>
          <aside className="plannerPreview" aria-label="Project concepts and live brief">
            <ProjectConcept services={picked} business={details.business} />
            <div className="briefPanel liveBrief">
              <p className="eyebrow">YOUR PROJECT BRIEF</p>
              <h3>{details.business.trim() || 'What we know so far'}</h3>
              {idea && <p className="briefIdea">{idea}</p>}
              <div className="briefServices" aria-live="polite">
                {picked.length ? <ul aria-label="Selected services">{picked.map(service => <li key={service}>{service}</li>)}</ul> : <p>Pick the services you have in mind. Your choices will appear here.</p>}
              </div>
              {(plan || startedScope) && <dl className="briefFacts">
                {plan && <div><dt>Selected plan</dt><dd className="planTag">{plan}</dd></div>}
                {startedScope && scope.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
              </dl>}
            </div>
            <div className="plannerNext">
              <h4>What happens next?</h4>
              <ol>
                <li><strong>We read your brief.</strong> We’ll ask about anything we need to clarify.</li>
                <li><strong>You see a tailored demo.</strong> We use your feedback to agree on the direction.</li>
                <li><strong>We give you a fixed quote.</strong> Once the scope is agreed, you can decide whether to go ahead.</li>
              </ol>
            </div>
            <a className="expertBadge" href="mailto:info@dormientdigital.com?subject=Talk%20to%20a%20Dormient%20expert">
              <span><small>Want to talk it through?</small><strong>Talk to an expert</strong></span>
              <span className="expertArrow" aria-hidden="true">↗</span>
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
