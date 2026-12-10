'use client';

import { useId, useState } from 'react';

const examples = {
  Website: { title: 'Business website', image: '/direction-2.jpeg', alt: 'Light desktop website concept with oversized typography', tone: 'paper' },
  'Online store': { title: 'Storefront and checkout', image: '/direction-3.jpeg', alt: 'Desktop storefront concept showing products and a shopping cart', tone: 'ink' },
  Branding: { title: 'Visual identity', image: '/direction-4.jpeg', alt: 'Brand identity board with logo variations and a colour palette', tone: 'ink' },
  'Mobile app': { title: 'Booking app', label: 'Appointments today', number: '12', status: '4 slots available', list: 'Upcoming appointments', rows: [['09:30', 'Consultation', 'Confirmed', '30-minute appointment. A reminder is scheduled.'], ['11:15', 'Follow-up', 'Confirmed', '15-minute appointment. The customer has confirmed.'], ['14:00', 'First visit', 'Pending', '45-minute appointment. Waiting for confirmation.']] },
  'Custom software': { title: 'Team workspace', label: 'Open projects', number: '08', status: '3 due this week', list: 'Project pipeline', rows: [['01', 'Client onboarding', 'In progress', 'Intake approved. Account setup is the next task.'], ['02', 'Inventory sync', 'In review', 'Product mapping is ready for the operations team to check.'], ['03', 'Weekly reporting', 'Ready', 'The current report is ready to share with the team.']] },
  'Hosting & care': { title: 'Site health', label: 'Uptime this month', number: '99.98%', status: 'All systems healthy', list: 'Recent checks', rows: [['SSL', 'Certificate', 'Active', 'The HTTPS certificate is valid and automatic renewal is enabled.'], ['BKP', 'Daily backup', 'Complete', 'The latest scheduled backup completed successfully.'], ['WEB', 'Page monitoring', 'Online', 'The last availability check received a successful response.']] }
};

export default function ProjectConcept({ services, business }) {
  const [preference, setPreference] = useState(null);
  const [view, setView] = useState('wide');
  const [openRecord, setOpenRecord] = useState(null);
  const recordId = useId();
  const available = services.length ? services : ['Website'];
  const selected = available.includes(preference) ? preference : available.at(-1);
  const example = examples[selected];

  return (
    <section className="conceptStudio" aria-label="Service concept preview">
      <div className="conceptHeading"><h3>See what it could look like</h3><span>Example concept</span></div>
      {available.length > 1 && <div className="conceptSwitch" role="group" aria-label="Preview service">
        {available.map(service => <button type="button" key={service} onClick={() => setPreference(service)} aria-pressed={selected === service}>{service}</button>)}
      </div>}
      <div className="conceptDevice">
        <div className="conceptChrome">
          <span className="conceptDots" aria-hidden="true"><i/><i/><i/></span>
          <strong title={business.trim() || example.title}>{business.trim() || example.title}</strong>
          <span className="conceptSurface">{example.image ? 'DESIGN' : 'WORKSPACE'}</span>
        </div>
        <div className="conceptContent" key={selected}>
          {example.image ? <>
            <div className="conceptToolbar">
              <span>Concept view</span>
              <div className="conceptModes" role="group" aria-label="Concept view size">
                <button type="button" aria-pressed={view === 'wide'} onClick={() => setView('wide')}>Wide</button>
                <button type="button" aria-pressed={view === 'compact'} onClick={() => setView('compact')}>Compact</button>
              </div>
            </div>
            <div className="conceptViewport" data-view={view}>
              <div className={'conceptArtwork tone-' + example.tone}>
                <img src={example.image} alt={example.alt} width="1300" height="700" loading="lazy" />
              </div>
            </div>
          </> : <div className="conceptWorkspace">
            <div className="conceptKpi"><span>{example.label}</span><strong>{example.number}</strong><small>{example.status}</small></div>
            <strong className="conceptListHeading">{example.list}</strong>
            <ul>{example.rows.map(([key, label, status, details]) => {
              const active = openRecord === selected + key;
              const id = recordId + key;
              return <li key={key}>
                <button type="button" className="conceptRecord" aria-expanded={active} aria-controls={id} onClick={() => setOpenRecord(active ? null : selected + key)}>
                  <span className="conceptRowKey">{key}</span><strong>{label}</strong><span className="conceptStatus">{status}</span>
                </button>
                <p id={id} className="conceptRecordDetails" hidden={!active}>{details}</p>
              </li>;
            })}</ul>
          </div>}
        </div>
      </div>
    </section>
  );
}
